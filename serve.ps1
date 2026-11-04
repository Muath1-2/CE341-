param([int]$Port = 8341, [switch]$NoBrowser)
$ErrorActionPreference = 'Stop'
$siteRoot = [IO.Path]::GetFullPath($PSScriptRoot)
$listener = New-Object Net.Sockets.TcpListener([Net.IPAddress]::Loopback, $Port)
try { $listener.Start() } catch { Write-Host "Cannot start port $Port. Close the other server or use the existing http://localhost:$Port page. The server has not started."; exit 1 }
Write-Host "CE341 Study Tutor: http://localhost:$Port"
Write-Host 'Keep this window open. Press Ctrl+C to stop. No internet connection is needed.'
if (!$NoBrowser) { Start-Process "http://localhost:$Port" }
$mime = @{'.html'='text/html; charset=utf-8';'.js'='text/javascript; charset=utf-8';'.mjs'='text/javascript; charset=utf-8';'.css'='text/css; charset=utf-8';'.pdf'='application/pdf';'.json'='application/json; charset=utf-8';'.wasm'='application/wasm';'.txt'='text/plain; charset=utf-8';'.md'='text/plain; charset=utf-8';'.png'='image/png';'.jpg'='image/jpeg';'.bcmap'='application/octet-stream';'.pfb'='application/octet-stream';'.ttf'='font/ttf'}
try {
 while ($true) {
  $client = $listener.AcceptTcpClient()
  $client.ReceiveTimeout=5000; $client.SendTimeout=15000
  $stream=$client.GetStream()
  try {
   $reader=New-Object IO.StreamReader($stream,[Text.Encoding]::ASCII,$false,1024,$true)
   $request=$reader.ReadLine()
   if (!$request) { continue }
   $parts=$request.Split(' ')
   do { $line=$reader.ReadLine() } while ($null -ne $line -and $line -ne '')
   $code='200 OK'; $type='text/plain; charset=utf-8'; $body=[Text.Encoding]::UTF8.GetBytes('Not found')
   if ($parts[0] -notin @('GET','HEAD')) { $code='405 Method Not Allowed' }
   else {
    $relative=[Uri]::UnescapeDataString(($parts[1] -split '\?')[0]).TrimStart('/').Replace('/',[IO.Path]::DirectorySeparatorChar)
    if (!$relative) { $relative='index.html' }
    $target=[IO.Path]::GetFullPath([IO.Path]::Combine($siteRoot,$relative))
    if (!$target.StartsWith($siteRoot+[IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase)) { $code='403 Forbidden' }
    elseif (!(Test-Path -LiteralPath $target -PathType Leaf)) { $code='404 Not Found' }
    else { $body=[IO.File]::ReadAllBytes($target); $ext=[IO.Path]::GetExtension($target).ToLowerInvariant(); if ($mime.ContainsKey($ext)) { $type=$mime[$ext] } else { $type='application/octet-stream' } }
   }
   $header="HTTP/1.1 $code`r`nContent-Type: $type`r`nContent-Length: $($body.Length)`r`nCache-Control: no-cache`r`nX-Content-Type-Options: nosniff`r`nConnection: close`r`n`r`n"
   $bytes=[Text.Encoding]::ASCII.GetBytes($header); $stream.Write($bytes,0,$bytes.Length)
   if ($parts[0] -ne 'HEAD') { $stream.Write($body,0,$body.Length) }
   $stream.Flush()
  } catch { Write-Verbose $_.Exception.Message }
  finally { $stream.Dispose(); $client.Dispose() }
 }
} finally { $listener.Stop() }
