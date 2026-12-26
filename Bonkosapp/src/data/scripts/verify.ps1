param([string]$Iso, [string]$Sha256)
$ErrorActionPreference = "Stop"
trap { [Console]::Error.WriteLine($_); exit 1 }
if ($Sha256.Length -ne 64) {
  [Console]::Error.WriteLine("usage: verify.ps1 <FILE> <SHA-256>")
  exit 2
}
$report = bonk hash $Iso --json
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
if (($report | ConvertFrom-Json).sha256 -ne $Sha256) {
  [Console]::Error.WriteLine("FAILED: $Iso")
  exit 6
}
"OK: $Iso"
