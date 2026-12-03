param([Parameter(Mandatory)][string]$LogDirectory, [Parameter(Mandatory)][string]$ResponseDirectory)
$ErrorActionPreference = 'Stop'
$rows = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot '../data/runs.json') | ConvertFrom-Json
function Read-ConsoleObject([string]$line) {
    $s = $line.Substring($line.IndexOf('{')).TrimEnd("'")
    try { return ($s | ConvertFrom-Json -ErrorAction Stop) }
    catch { return ($s.Replace('\\"','\"') | ConvertFrom-Json -ErrorAction Stop) }
}
function Host-Key([string]$url) { ([uri]$url).Host.ToLowerInvariant() -replace '^www\.', '' }
foreach ($row in $rows) {
    $i = [int]$row.intent.Substring(3)
    $j = $row.run
    if ($i -le 2) {
        $suffix = if ($i -eq 1) { "$j" } else { "2-$j" }
        $o = Get-Content -Raw -Encoding UTF8 (Join-Path $ResponseDirectory "Responses API Web Search$suffix.json") | ConvertFrom-Json
    } else {
        $lines = @(Get-Content -Encoding UTF8 (Join-Path $LogDirectory "console log-$i.json"))
        $run = Read-ConsoleObject $lines[2*$j-2]
        $o = Read-ConsoleObject $lines[2*$j-1]
        if ($run.response_id -ne $o.id -or $run.iteration -ne $j -or $run.intent -ne $row.intent -or $run.duration_ms -ne $row.client_ms) { throw "Koşu kimliği veya süre uyuşmazlığı $i/$j" }
    }
    $calls = @($o.output | Where-Object type -eq web_search_call)
    $queries = @($calls | ForEach-Object { if ($_.action.queries) { $_.action.queries } elseif ($_.action.query) { $_.action.query } })
    $sources = @($calls | ForEach-Object { $_.action.sources } | Where-Object url | ForEach-Object { Host-Key $_.url })
    $cites = @($o.output | Where-Object type -eq message | ForEach-Object {$_.content} | Where-Object type -eq output_text | ForEach-Object {$_.annotations} | Where-Object type -eq url_citation | ForEach-Object { Host-Key $_.url })
    $actions = @($calls | ForEach-Object { $_.action.type })
    if ($o.model -ne $row.model -or $o.status -ne $row.status -or $o.usage.input_tokens -ne $row.input -or $o.usage.output_tokens -ne $row.output -or $o.usage.total_tokens -ne $row.total -or $o.usage.input_tokens_details.cached_tokens -ne $row.cached -or $o.completed_at-$o.created_at -ne $row.server_s) { throw "Yanıt alanları uyuşmuyor $i/$j" }
    foreach ($key in 'actions','queries','source_hosts','citation_hosts') {
        $values = switch ($key) { actions {$actions} queries {$queries} source_hosts {$sources} citation_hosts {$cites} }
        if (($values -join "`n") -cne ($row.$key -join "`n")) { throw "Dizi uyuşmazlığı $i/$j $key" }
    }
}
"30 API yanıtı doğrulandı."
