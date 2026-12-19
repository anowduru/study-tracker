$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$destination = Join-Path $root 'dist'
$staging = Join-Path $destination 'azure-study-tracker'
if (Test-Path -LiteralPath $staging) { throw "Staging folder already exists: $staging. Inspect and remove this specific generated folder before packaging again." }
New-Item -ItemType Directory -Path $staging -Force | Out-Null
foreach ($name in @('public', 'api', 'content', 'scripts', 'test', '.github')) {
    $target = Join-Path $staging $name
    New-Item -ItemType Directory -Path $target -Force | Out-Null
    Get-ChildItem -LiteralPath (Join-Path $root $name) -Force |
        Where-Object { $_.Name -notin @('node_modules', 'local.settings.json') } |
        Copy-Item -Destination $target -Recurse
}
foreach ($name in @('README.md', 'DEPLOY.md', 'Configure-Credentials.ps1', 'Deploy.ps1', 'package.json', 'package-lock.json', 'playwright.config.cjs', '.gitignore')) {
    Copy-Item -LiteralPath (Join-Path $root $name) -Destination $staging
}
$zip = Join-Path $destination 'azure-study-tracker.zip'
Compress-Archive -Path $staging -DestinationPath $zip -Force
Get-Item -LiteralPath $zip | Select-Object FullName, Length
