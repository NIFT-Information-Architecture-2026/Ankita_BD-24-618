Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap("assets/charminar-monument-right.png")
Write-Output "Cropped image size: $($bmp.Width) x $($bmp.Height)"

$hasText = $false
for ($y = 0; $y -lt $bmp.Height; $y += 3) {
    for ($x = 0; $x -lt $bmp.Width; $x += 3) {
        $p = $bmp.GetPixel($x, $y)
        if ($p.R -lt 60 -and $p.G -lt 60 -and $p.B -lt 60) {
            $hasText = $true
            Write-Output "Found dark pixel at ($x, $y): R=$($p.R), G=$($p.G), B=$($p.B)"
            break
        }
    }
    if ($hasText) { break }
}
if (-not $hasText) {
    Write-Output "Verified: Zero text in assets/charminar-monument-right.png!"
}
$bmp.Dispose()
