$ErrorActionPreference = 'Stop'
$dir = $PSScriptRoot
$outDir = Join-Path $dir 'png'
New-Item -ItemType Directory -Path $outDir -Force | Out-Null

$edge = @(
    'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    'C:\Program Files\Google\Chrome\Application\chrome.exe'
) | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $edge) { throw 'Microsoft Edge ou Chrome não encontrado para exportar PNG.' }

Get-ChildItem -Path $dir -Filter 'slide-*.svg' | Sort-Object Name | ForEach-Object {
    $pngPath = Join-Path $outDir ($_.BaseName + '.png')
    $uri = [Uri]::new($_.FullName).AbsoluteUri
    & $edge --headless=new --disable-gpu --hide-scrollbars --window-size=1080,1350 "--screenshot=$pngPath" $uri
    Write-Host "Gerado: $pngPath"
}

Write-Host "`nPronto! Todos os 6 PNGs (1080x1350) foram salvos em: $outDir"
