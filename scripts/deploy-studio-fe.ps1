$ErrorActionPreference = 'Stop'

# ===== Deploy config =====
$ServerIp = '14.225.192.95'
$ServerUser = 'root'
$RemoteDir = '/opt/customer-ecard-fe'
$ArchiveName = 'customer-ecard-fe-deploy.tar.gz'
$ComposeProjectName = 'customer_ecard_fe_global'
$AppPort = 3003
$HealthCheckDomain = 'thiepthanhbinh.com'
$SshOptions = @('-o', 'ConnectTimeout=15', '-o', 'StrictHostKeyChecking=accept-new')

function Invoke-CheckedCommand {
  param(
    [Parameter(Mandatory = $true)] [string] $FilePath,
    [Parameter(Mandatory = $true)] [string[]] $Arguments,
    [Parameter(Mandatory = $true)] [string] $StepName
  )

  & $FilePath @Arguments
  if ($LASTEXITCODE -ne 0) {
    throw "$StepName failed with exit code $LASTEXITCODE"
  }
}

# ===== Paths =====
$ProjectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $ProjectRoot

Write-Host '==> Packaging source...' -ForegroundColor Cyan
if (Test-Path $ArchiveName) {
  Remove-Item $ArchiveName -Force
}

Invoke-CheckedCommand -FilePath 'tar' -Arguments @(
  '--exclude=node_modules',
  '--exclude=.next',
  '--exclude=.git',
  '--exclude=.env',
  '--exclude=.env.*',
  "--exclude=$ArchiveName",
  '-czf',
  $ArchiveName,
  '.'
) -StepName 'Packaging source'

if (-not (Test-Path $ArchiveName)) {
  throw 'Failed to create deployment archive.'
}

Write-Host '==> Ensuring remote directory exists...' -ForegroundColor Cyan
Invoke-CheckedCommand -FilePath 'ssh' -Arguments ($SshOptions + @("$ServerUser@$ServerIp", "mkdir -p $RemoteDir")) -StepName 'Ensure remote directory'

Write-Host '==> Uploading archive...' -ForegroundColor Cyan
Invoke-CheckedCommand -FilePath 'scp' -Arguments ($SshOptions + @(".\$ArchiveName", "$ServerUser@$ServerIp`:$RemoteDir/")) -StepName 'Upload source archive'

Write-Host "==> Extracting and deploying container on port $AppPort..." -ForegroundColor Cyan
$remoteDeploy = "set -e; cd $RemoteDir; tar -xzf $ArchiveName; rm -f $ArchiveName; docker compose -p $ComposeProjectName build --no-cache; docker compose -p $ComposeProjectName up -d --remove-orphans; docker compose -p $ComposeProjectName ps"
Invoke-CheckedCommand -FilePath 'ssh' -Arguments ($SshOptions + @("$ServerUser@$ServerIp", $remoteDeploy)) -StepName 'Remote docker deploy'

Write-Host '==> Health checks...' -ForegroundColor Cyan
Invoke-CheckedCommand -FilePath 'ssh' -Arguments ($SshOptions + @("$ServerUser@$ServerIp", "curl -I http://127.0.0.1:$AppPort | head -n 5")) -StepName 'Health check container'
Invoke-CheckedCommand -FilePath 'ssh' -Arguments ($SshOptions + @("$ServerUser@$ServerIp", "curl -I https://$HealthCheckDomain | head -n 5")) -StepName 'Health check domain'

Write-Host 'Deploy completed successfully.' -ForegroundColor Green
