#Requires -Version 5.1
<#
.SYNOPSIS
  chat-overdrive-bridge - Chrome CDP debug launcher with conflict detection and port fallback.
#>
[CmdletBinding()]
param(
  [int]$PreferredPort = 0,
  [int[]]$FallbackPorts = @(9224, 9225, 9226),
  [string]$ProfileDir = (Join-Path $env:LOCALAPPDATA 'Google\Chrome-Overdrive-Bridge-Profile'),
  [switch]$NoPause,
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
$IsPt = ((Get-UICulture).Name -like 'pt*')

function T([string]$pt, [string]$en) { if ($IsPt) { return $pt } else { return $en } }
function Say([string]$m, [string]$c = 'Gray') { Write-Host $m -ForegroundColor $c }
function Ok([string]$m) { Say "  [OK] $m" 'Green' }
function Warn([string]$m) { Say "  [!] $m" 'Yellow' }
function AutoMsg([string]$m) { Say "  [AUTO] $m" 'Cyan' }
function FailMsg([string]$m) { Say "  [ERRO/ERROR] $m" 'Red' }

function Wait-IfNeeded {
  if (-not $NoPause -and -not $DryRun) {
    Write-Host ''
    [void](Read-Host (T 'Pressione Enter para fechar esta janela' 'Press Enter to close this window'))
  }
}

function Find-Chrome {
  $candidates = @(
    (Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'),
    (Join-Path ${env:ProgramFiles(x86)} 'Google\Chrome\Application\chrome.exe'),
    (Join-Path $env:LOCALAPPDATA 'Google\Chrome\Application\chrome.exe')
  )
  foreach ($c in $candidates) {
    if ($c -and (Test-Path $c)) { return $c }
  }
  return $null
}

function Write-Utf8NoBom([string]$Path, [string]$Text) {
  [System.IO.File]::WriteAllText($Path, $Text, (New-Object System.Text.UTF8Encoding($false)))
}

function Write-EndpointStateFile([string]$Dir, [int]$Port) {
  if (-not (Test-Path $Dir)) {
    New-Item -ItemType Directory -Path $Dir -Force | Out-Null
  }
  $statePath = Join-Path $Dir 'cdp-endpoint.json'
  $payload = [ordered]@{
    endpointUrl = "http://127.0.0.1:$Port"
    port        = $Port
    updatedAt   = (Get-Date).ToUniversalTime().ToString('o')
  } | ConvertTo-Json -Depth 5
  Write-Utf8NoBom $statePath $payload
  return $statePath
}

function Test-LoopbackPortListening([int]$Port) {
  $client = $null
  try {
    $client = New-Object System.Net.Sockets.TcpClient
    $ar = $client.BeginConnect('127.0.0.1', $Port, $null, $null)
    if ($ar.AsyncWaitHandle.WaitOne(350, $false)) {
      $client.EndConnect($ar)
      return $true
    }
    return $false
  } catch {
    return $false
  } finally {
    if ($client) {
      try { $client.Close() } catch { }
    }
  }
}

function Get-ListeningOwnerPid([int]$Port) {
  try {
    $lines = & netstat -ano -p TCP 2>$null
    $pattern = "^\s*TCP\s+(127\.0\.0\.1|\[::1\]|0\.0\.0\.0):$Port\s+\S+\s+LISTENING\s+(\d+)\s*$"
    foreach ($line in $lines) {
      if ($line -match $pattern) {
        return [int]$Matches[2]
      }
    }
  } catch { }
  return 0
}

function Get-PortState([int]$Port) {
  $listening = Test-LoopbackPortListening $Port
  $ownerPid = Get-ListeningOwnerPid $Port
  if (-not $listening -and $ownerPid -gt 0) {
    $listening = $true
  }

  $procName = $null
  if ($ownerPid -gt 0) {
    $procName = (Get-Process -Id $ownerPid -ErrorAction SilentlyContinue).ProcessName
  }

  $httpStatus = 0
  $browser = $null
  if ($listening) {
    try {
      $req = [System.Net.HttpWebRequest]::Create("http://127.0.0.1:$Port/json/version")
      $req.Method = 'GET'
      $req.Timeout = 1200
      $req.ReadWriteTimeout = 1200
      $resp = $req.GetResponse()
      try {
        $httpStatus = [int]$resp.StatusCode
        $sr = New-Object System.IO.StreamReader($resp.GetResponseStream())
        try {
          $body = $sr.ReadToEnd()
          if ($body) {
            $json = $body | ConvertFrom-Json
            if ($json.Browser) { $browser = [string]$json.Browser }
          }
        } finally {
          $sr.Dispose()
        }
      } finally {
        $resp.Close()
      }
    } catch [System.Net.WebException] {
      if ($_.Exception.Response) {
        $httpStatus = [int]$_.Exception.Response.StatusCode
        $_.Exception.Response.Close()
      }
    } catch { }
  }

  return [pscustomobject]@{
    Port        = $Port
    Listening   = $listening
    HttpStatus  = $httpStatus
    Browser     = $browser
    Pid         = $ownerPid
    ProcessName = $procName
  }
}

function Get-IsolatedChromeProcesses([string]$Dir) {
  $leaf = Split-Path -Leaf $Dir
  try {
    $all = Get-CimInstance Win32_Process -Filter "Name = 'chrome.exe'" -ErrorAction SilentlyContinue
    return @($all | Where-Object {
      $cmd = [string]$_.CommandLine
      $cmd -and ($cmd.IndexOf($Dir, [System.StringComparison]::OrdinalIgnoreCase) -ge 0 -or
        ($leaf -and $cmd.IndexOf($leaf, [System.StringComparison]::OrdinalIgnoreCase) -ge 0))
    })
  } catch {
    return @()
  }
}

try {
  Say '==============================================================================' 'Cyan'
  Say '      INICIALIZADOR GOOGLE CHROME DEVTOOLS DEBUGGER (CHAT BRIDGE)' 'Cyan'
  Say '==============================================================================' 'Cyan'
  if ($DryRun) {
    Warn (T 'Modo dry-run: nenhuma janela sera aberta nem alterada.' 'Dry-run mode: nothing will be launched or changed.')
  }

  $chromePath = Find-Chrome
  if (-not $chromePath) {
    FailMsg (T 'O executavel chrome.exe nao foi encontrado nos caminhos padrao.' 'chrome.exe was not found in the standard paths.')
    Wait-IfNeeded
    exit 1
  }
  Ok (T "Chrome encontrado: $chromePath" "Chrome found: $chromePath")
  Ok (T "Perfil isolado: $ProfileDir" "Isolated profile: $ProfileDir")

  # Resolve porta preferida e regra de fallback
  $allowFallback = $true
  if ($PreferredPort -gt 0) {
    $allowFallback = $false
  } elseif ($env:CHAT_BRIDGE_CDP_PORT -and $env:CHAT_BRIDGE_CDP_PORT.Trim() -match '^\d+$') {
    $PreferredPort = [int]$env:CHAT_BRIDGE_CDP_PORT.Trim()
    $allowFallback = $false
  } elseif ($env:CHAT_BRIDGE_CDP_URL -and $env:CHAT_BRIDGE_CDP_URL.Trim() -match '^https?://127\.0\.0\.1:(\d+)') {
    $PreferredPort = [int]$Matches[1]
    $allowFallback = $false
  } else {
    $PreferredPort = 9222
  }

  # Confere se o perfil isolado ja esta aberto (com ou sem debug)
  $isolatedProcs = Get-IsolatedChromeProcesses $ProfileDir
  if ($isolatedProcs.Count -gt 0) {
    $reusablePort = 0
    foreach ($p in $isolatedProcs) {
      if ([string]$p.CommandLine -match '--remote-debugging-port=(\d+)') {
        $reusablePort = [int]$Matches[1]
        break
      }
    }

    if ($reusablePort -gt 0) {
      $reusableState = Get-PortState $reusablePort
      if ($reusableState.HttpStatus -eq 200) {
        Ok (T "Chrome de teste do Overdrive Bridge ja esta ativo em 127.0.0.1:$reusablePort ($($reusableState.Browser))." "Overdrive Bridge test Chrome is already active on 127.0.0.1:$reusablePort ($($reusableState.Browser)).")
        if ($DryRun) {
          AutoMsg (T "(dry-run) reutilizaria 127.0.0.1:$reusablePort e abriria http://127.0.0.1:$reusablePort/json/version" "(dry-run) would reuse 127.0.0.1:$reusablePort and open http://127.0.0.1:$reusablePort/json/version")
        } else {
          $stateFile = Write-EndpointStateFile $ProfileDir $reusablePort
          Ok (T "Endpoint salvo em: $stateFile" "Endpoint saved to: $stateFile")
          Start-Process -FilePath $chromePath -ArgumentList @("--user-data-dir=$ProfileDir", "http://127.0.0.1:$reusablePort/json/version") | Out-Null
        }
        Wait-IfNeeded
        exit 0
      }
    }

    Warn (T 'O perfil isolado Chrome-Overdrive-Bridge-Profile ja estava aberto sem modo debug funcional.' 'The isolated Chrome-Overdrive-Bridge-Profile was already running without a working debug port.')
    if ($DryRun) {
      AutoMsg (T "(dry-run) fecharia $($isolatedProcs.Count) processo(s) apenas do perfil isolado antes de reiniciar em modo debug." "(dry-run) would close $($isolatedProcs.Count) isolated-profile process(es) before relaunching with debugging.")
    } else {
      foreach ($p in $isolatedProcs) {
        Stop-Process -Id $p.ProcessId -Force -ErrorAction SilentlyContinue
      }
      $deadline = (Get-Date).AddSeconds(3)
      while ((Get-Date) -lt $deadline) {
        if ((Get-IsolatedChromeProcesses $ProfileDir).Count -eq 0) { break }
        Start-Sleep -Milliseconds 150
      }
      Ok (T 'Instancia anterior do perfil isolado encerrada com seguranca (seu Chrome pessoal nao foi tocado).' 'Previous isolated-profile instance closed cleanly (your personal Chrome was untouched).')
    }
  }

  # Verifica conflito na porta preferida e escolhe porta livre
  $selectedPort = $PreferredPort
  $prefState = Get-PortState $PreferredPort
  if ($prefState.Listening) {
    $ownerLabel = if ($prefState.ProcessName) { "$($prefState.ProcessName) (PID $($prefState.Pid))" } elseif ($prefState.Pid -gt 0) { "PID $($prefState.Pid)" } else { (T 'processo local' 'local process') }
    Warn (T "A porta 127.0.0.1:$PreferredPort ja esta ocupada por $ownerLabel." "Port 127.0.0.1:$PreferredPort is already in use by $ownerLabel.")
    if ($prefState.HttpStatus -eq 404) {
      Warn (T '  -> /json/version respondeu HTTP 404 (comum quando chrome://inspect/#remote-debugging esta ligado no Chrome pessoal ou outro servico usa essa porta).' '  -> /json/version returned HTTP 404 (common when chrome://inspect/#remote-debugging is enabled in personal Chrome or another local tool binds this port).')
    } elseif ($prefState.HttpStatus -eq 200) {
      $bName = if ($prefState.Browser) { $prefState.Browser } else { 'CDP' }
      Warn (T "  -> Outro navegador/IDE ($bName) ja controla a porta $PreferredPort." "  -> Another browser/IDE ($bName) already controls port $PreferredPort.")
    }

    if (-not $allowFallback) {
      FailMsg (T "A porta $PreferredPort foi fixada explicitamente e esta ocupada. Libere a porta $PreferredPort ou remova CHAT_BRIDGE_CDP_PORT/CHAT_BRIDGE_CDP_URL." "Port $PreferredPort was explicitly pinned and is busy. Free port $PreferredPort or unset CHAT_BRIDGE_CDP_PORT/CHAT_BRIDGE_CDP_URL.")
      Wait-IfNeeded
      exit 1
    }

    $foundFree = 0
    foreach ($candidate in $FallbackPorts) {
      $candState = Get-PortState $candidate
      if (-not $candState.Listening) {
        $foundFree = $candidate
        break
      }
    }

    if ($foundFree -eq 0) {
      FailMsg (T 'Nenhuma porta loopback livre encontrada na lista de reserva (9224, 9225, 9226). Feche o processo na porta 9222 e tente de novo.' 'No free loopback port found in fallback list (9224, 9225, 9226). Close the process on port 9222 and try again.')
      Wait-IfNeeded
      exit 1
    }

    $selectedPort = $foundFree
    AutoMsg (T "Alternando automaticamente para a porta livre 127.0.0.1:$selectedPort (o chat-overdrive-bridge detecta sozinho)." "Automatically switching to free port 127.0.0.1:$selectedPort (chat-overdrive-bridge detects it automatically).")
  }

  $launchArgs = @(
    "--remote-debugging-port=$selectedPort",
    "--remote-debugging-address=127.0.0.1",
    "--user-data-dir=$ProfileDir",
    "http://127.0.0.1:$selectedPort/json/version"
  )

  if ($DryRun) {
    AutoMsg (T "(dry-run) gravaria cdp-endpoint.json para http://127.0.0.1:$selectedPort" "(dry-run) would write cdp-endpoint.json for http://127.0.0.1:$selectedPort")
    AutoMsg "(dry-run) chrome args: $($launchArgs -join ' ')"
    exit 0
  }

  $stateFile = Write-EndpointStateFile $ProfileDir $selectedPort
  Ok (T "Endpoint gravado em: $stateFile" "Endpoint saved to: $stateFile")
  Say (T "Iniciando Chrome em http://127.0.0.1:$selectedPort ..." "Starting Chrome on http://127.0.0.1:$selectedPort ...") 'Gray'

  Start-Process -FilePath $chromePath -ArgumentList $launchArgs | Out-Null

  $ready = $null
  $waitLimit = (Get-Date).AddSeconds(6)
  while ((Get-Date) -lt $waitLimit) {
    Start-Sleep -Milliseconds 250
    $probe = Get-PortState $selectedPort
    if ($probe.HttpStatus -eq 200) {
      $ready = $probe
      break
    }
  }

  if ($ready) {
    Ok (T "CDP ativo em http://127.0.0.1:$selectedPort/json/version ($($ready.Browser))." "CDP active at http://127.0.0.1:$selectedPort/json/version ($($ready.Browser)).")
  } else {
    Warn (T "O Chrome foi iniciado em 127.0.0.1:$selectedPort, mas /json/version ainda nao respondeu 200 em 6s. Confira a janela aberta." "Chrome started on 127.0.0.1:$selectedPort, but /json/version did not return 200 within 6s. Check the opened window.")
  }

  Say (T 'Faca login nos chats nessa janela e deixe-a aberta enquanto usa o bridge.' 'Sign in to your chats in this window and keep it open while using the bridge.') 'Gray'
  Wait-IfNeeded
  exit 0
} catch {
  FailMsg $_.Exception.Message
  Wait-IfNeeded
  exit 1
}
