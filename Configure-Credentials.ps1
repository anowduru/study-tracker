param()
$ErrorActionPreference = 'Stop'
$username = Read-Host 'Choose a username (1-64 characters)'
if ([string]::IsNullOrWhiteSpace($username) -or $username.Length -gt 64) {
    throw 'Username must contain 1-64 characters.'
}
$secure = Read-Host 'Choose a password (12-128 characters; input hidden)' -AsSecureString
$confirm = Read-Host 'Confirm password (input hidden)' -AsSecureString
$passwordPtr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
$confirmPtr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($confirm)
$previousEncoding = $OutputEncoding
try {
    $OutputEncoding = [System.Text.UTF8Encoding]::new($false)
    $password = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordPtr)
    $confirmation = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($confirmPtr)
    if ($password -cne $confirmation) { throw 'Passwords do not match.' }
    if ($password.Length -lt 12 -or $password.Length -gt 128) { throw 'Use 12-128 characters.' }
    $script = Join-Path $PSScriptRoot 'scripts\hash-password.cjs'
    $hash = @{ password = $password } | ConvertTo-Json -Compress | & node $script
    if ($LASTEXITCODE -ne 0) { throw 'Password hashing failed.' }
    Write-Host ''
    Write-Host 'Paste these values into Azure Static Web App > Environment variables:'
    Write-Host "TRACKER_USERNAME = $($username.Trim())"
    Write-Host "TRACKER_PASSWORD_HASH = $hash"
    Write-Host ''
    Write-Host 'The plaintext password was not written to a file or passed as a command-line argument.'
} finally {
    $OutputEncoding = $previousEncoding
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordPtr)
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($confirmPtr)
    $password = $null
    $confirmation = $null
    $secure.Dispose()
    $confirm.Dispose()
}
