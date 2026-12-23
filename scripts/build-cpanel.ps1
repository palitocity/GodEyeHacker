$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$outputRoot = Join-Path $projectRoot 'cpanel-dist'
$archivePath = Join-Path $projectRoot 'godeyehacker-cpanel-ready.zip'

Set-Location $projectRoot
& npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Next.js production build failed.' }

if (Test-Path -LiteralPath $outputRoot) { Remove-Item -LiteralPath $outputRoot -Recurse -Force }
New-Item -ItemType Directory -Path $outputRoot | Out-Null

Copy-Item -Path '.next/standalone/*' -Destination $outputRoot -Recurse -Force
# Next.js may trace the build-time .env into standalone output. Production
# credentials must be configured in cPanel, never distributed in the archive.
$tracedEnv = Join-Path $outputRoot '.env'
if (Test-Path -LiteralPath $tracedEnv) { Remove-Item -LiteralPath $tracedEnv -Force }
New-Item -ItemType Directory -Path (Join-Path $outputRoot '.next/static') -Force | Out-Null
Copy-Item -Path '.next/static/*' -Destination (Join-Path $outputRoot '.next/static') -Recurse -Force
if (Test-Path -LiteralPath 'public') { Copy-Item -LiteralPath 'public' -Destination $outputRoot -Recurse -Force }

Copy-Item -LiteralPath 'cpanel-start.js' -Destination (Join-Path $outputRoot 'app.js')
Copy-Item -LiteralPath '.htaccess' -Destination $outputRoot
Copy-Item -LiteralPath '.env.example' -Destination (Join-Path $outputRoot '.env.example')
Copy-Item -LiteralPath 'prisma/schema.sql' -Destination (Join-Path $outputRoot 'schema.sql')
New-Item -ItemType Directory -Path (Join-Path $outputRoot 'prisma') -Force | Out-Null
Copy-Item -LiteralPath 'prisma/schema.prisma' -Destination (Join-Path $outputRoot 'prisma/schema.prisma')
Copy-Item -LiteralPath 'deployment-package.json' -Destination (Join-Path $outputRoot 'package.json')

$standaloneServer = Join-Path $outputRoot 'server.js'
if (-not (Test-Path -LiteralPath $standaloneServer)) { throw 'Standalone server.js was not produced.' }
Move-Item -LiteralPath $standaloneServer -Destination (Join-Path $outputRoot 'standalone-server.js')

if (Test-Path -LiteralPath $archivePath) { Remove-Item -LiteralPath $archivePath -Force }
& tar.exe -a -cf $archivePath -C $outputRoot .
if ($LASTEXITCODE -ne 0) { throw 'Could not create the cPanel ZIP archive.' }
Write-Host "Created $archivePath"
