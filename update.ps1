param([Parameter(Position=0)][string[]]$Csv, [switch]$Replace)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (!$Csv) { $Csv = @(Read-Host 'Path to the weekly CSV') }
if (!(Test-Path .git)) { throw 'Publish the dashboard first.' }
$dirty = git status --porcelain
if ($LASTEXITCODE -ne 0) { throw 'Git status failed.' }
if ($dirty) { throw 'Working tree is not clean. Commit or review your changes first.' }
git pull --ff-only
if ($LASTEXITCODE -ne 0) { throw 'Git pull failed.' }
$pythonArgs = @('tools/import_scores.py') + $Csv
if ($Replace) { $pythonArgs += '--replace' }
if (Get-Command py -ErrorAction SilentlyContinue) { & py -3 @pythonArgs } else { & python @pythonArgs }
if ($LASTEXITCODE -ne 0) { throw 'Import failed. Nothing was published.' }
git diff --quiet -- docs/data/history.js
if ($LASTEXITCODE -eq 0) { Write-Host 'No new changes.'; return }
if ($LASTEXITCODE -ne 1) { throw 'Git diff failed.' }
git add -- docs/data/history.js
if ($LASTEXITCODE -ne 0) { throw 'Git add failed.' }
git commit -m 'Update weekly VS scores'
if ($LASTEXITCODE -ne 0) { throw 'Git commit failed.' }
git push
if ($LASTEXITCODE -ne 0) { throw 'Git push failed. The commit is local; retry git push.' }
Write-Host 'Updated. GitHub Pages will deploy automatically.' -ForegroundColor Green
