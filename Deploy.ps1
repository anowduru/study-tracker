param(
    [Parameter(Mandatory = $true)][string]$SubscriptionId,
    [Parameter(Mandatory = $true)][string]$ResourceGroup,
    [Parameter(Mandatory = $true)][string]$AppName
)
$ErrorActionPreference = 'Stop'
foreach ($tool in @('az', 'node', 'npm', 'npx')) {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) { throw "$tool is required. Use Azure Cloud Shell (PowerShell) or a local terminal with Node.js and Azure CLI." }
}
Push-Location $PSScriptRoot
$previousToken = $env:SWA_CLI_DEPLOYMENT_TOKEN
try {
    & az account set --subscription $SubscriptionId
    if ($LASTEXITCODE -ne 0) { throw 'Could not select the subscription. Sign in with az login if running locally.' }
    $raw = & az staticwebapp show --name $AppName --resource-group $ResourceGroup --output json
    if ($LASTEXITCODE -ne 0) { throw 'Static Web App not found. Create it in the portal first.' }
    $app = ($raw -join "`n") | ConvertFrom-Json
    if ($app.sku.name -ne 'Free') { throw 'This package expects the Free plan. Review the app tier and cost before proceeding.' }
    if (-not (Test-Path -LiteralPath '.\public\plan.json')) { throw 'Built plan is missing. Extract the complete ZIP.' }
    Push-Location (Join-Path $PSScriptRoot 'api')
    try {
        & npm ci --omit=dev --no-audit --no-fund
        if ($LASTEXITCODE -ne 0) { throw 'API dependency installation failed.' }
    } finally { Pop-Location }
    & node scripts/check.cjs
    if ($LASTEXITCODE -ne 0) { throw 'API packaging validation failed.' }
    $token = & az staticwebapp secrets list --name $AppName --resource-group $ResourceGroup --query properties.apiKey --output tsv
    if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($token)) { throw 'Could not obtain the deployment token.' }
    $env:SWA_CLI_DEPLOYMENT_TOKEN = ($token -join '').Trim()
    & npx --yes '@azure/static-web-apps-cli@2.1.0' deploy public --api-location api --api-language node --api-version 22 --env production
    if ($LASTEXITCODE -ne 0) { throw 'Deployment failed. See the CLI output above; do not treat the site as deployed.' }
    Write-Host "Deployment completed. Open https://$($app.defaultHostname)"
    Write-Host 'Complete the environment variables in DEPLOY.md, then verify login and a saved checkbox.'
} finally {
    $env:SWA_CLI_DEPLOYMENT_TOKEN = $previousToken
    $token = $null
    Pop-Location
}
