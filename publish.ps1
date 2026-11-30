param([string]$Repo = '1lob-vs-stats')
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
function Run([scriptblock]$Command) { & $Command; if ($LASTEXITCODE -ne 0) { throw "Command failed ($LASTEXITCODE)" } }
if (!(Get-Command git -ErrorAction SilentlyContinue) -or !(Get-Command gh -ErrorAction SilentlyContinue)) { throw 'Install Git and GitHub CLI first.' }
& gh auth status
if ($LASTEXITCODE -ne 0) { Run { gh auth login --hostname github.com --git-protocol https --web } }
Run { gh auth setup-git }
if (Test-Path .git) { throw 'This folder is already a Git repository. Use a fresh extracted copy for initial publication.' }
Run { git init -b main }
Run { git add -- .gitignore README.md publish.ps1 update.ps1 tools docs }
Run { git commit -m 'Initial VS analytics dashboard' }
Run { gh repo create $Repo --public --source . --remote origin --push }
$full = (gh repo view --json nameWithOwner --jq '.nameWithOwner')
if ($LASTEXITCODE -ne 0 -or !$full) { throw 'Unable to determine repository name.' }
'{"source":{"branch":"main","path":"/docs"}}' | gh api --method POST "repos/$full/pages" --input -
if ($LASTEXITCODE -ne 0) { throw "Repository uploaded, but Pages activation failed. Enable Pages from main /docs in https://github.com/$full/settings/pages" }
$url = gh api "repos/$full/pages" --jq '.html_url'
if ($LASTEXITCODE -ne 0) { throw 'Pages created, but URL lookup failed.' }
Write-Host "`nWebsite: $url" -ForegroundColor Green
Write-Host 'GitHub will finish the deployment automatically. Check the Actions tab for status.'
