$out = Join-Path $env:RUNNER_TEMP 'sampler.log'
while ($true) {
  try {
    $c = Get-Counter '\Processor(_Total)\% Processor Time','\Memory\Available MBytes','\PhysicalDisk(_Total)\Current Disk Queue Length','\PhysicalDisk(_Total)\% Disk Time' -ErrorAction Stop
    $v = $c.CounterSamples | ForEach-Object { '{0:N0}' -f $_.CookedValue }
    $top = Get-Process | Sort-Object CPU -Descending | Select-Object -First 6 | ForEach-Object { "$($_.ProcessName)=$([int]$_.CPU)" }
    $n = (Get-Process chrome, chrome-headless-shell -ErrorAction SilentlyContinue | Measure-Object).Count
    "$(Get-Date -Format HH:mm:ss) cpu=$($v[0]) memMB=$($v[1]) diskQ=$($v[2]) disk%=$($v[3]) chrome=$n top: $($top -join ' ')" | Add-Content $out
  } catch { "$(Get-Date -Format HH:mm:ss) err $_" | Add-Content $out }
  Start-Sleep -Seconds 2
}
