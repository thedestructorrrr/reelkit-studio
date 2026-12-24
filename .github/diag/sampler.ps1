$out = Join-Path $env:RUNNER_TEMP 'sampler.log'
$prev = @{}
while ($true) {
  try {
    $cpu = (Get-Counter '\Processor(_Total)\% Processor Time' -ErrorAction Stop).CounterSamples[0].CookedValue
    $procs = Get-CimInstance Win32_Process -Filter "name='chrome.exe'"
    $lines = @()
    foreach ($p in $procs) {
      $gp = Get-Process -Id $p.ProcessId -ErrorAction SilentlyContinue
      if (-not $gp) { continue }
      $c = [double]$gp.CPU; $d = $c - ($prev[$p.ProcessId] | ForEach-Object { $_ }); if (-not $prev.ContainsKey($p.ProcessId)) { $d = $c }
      $prev[$p.ProcessId] = $c
      $type = if ($p.CommandLine -match '--type=([\w-]+)') { $Matches[1] } else { 'browser' }
      $prof = if ($p.CommandLine -match 'profile-(\w+)') { $Matches[1] } else { '?' }
      $extra = if ($p.CommandLine -match '--utility-sub-type=([\w.]+)') { $Matches[1] } else { '' }
      if ($d -gt 0.3) { $lines += ('{0}:{1}{2}:{3:N1}s' -f $prof, $type, $(if ($extra) { "/$extra" } else { '' }), $d) }
    }
    $node = Get-Process node -ErrorAction SilentlyContinue | Measure-Object CPU -Sum
    "$(Get-Date -Format HH:mm:ss) cpu=$([int]$cpu) chrome=$(@($procs).Count) nodeCPU=$([int]$node.Sum) busy: $($lines -join ' ')" | Add-Content $out
  } catch { "$(Get-Date -Format HH:mm:ss) err $_" | Add-Content $out }
  Start-Sleep -Seconds 2
}
