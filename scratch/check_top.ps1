Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap("assets/charminar-reference-bg.png")

# Check minY of building in X=600..950
$minY = 585
for ($y = 0; $y -lt 300; $y++) {
    for ($x = 600; $x -lt 950; $x++) {
        $p = $bmp.GetPixel($x, $y)
        # Background is around R=255, G=241, B=230
        if ($p.R -lt 230 -or $p.G -lt 210 -or $p.B -lt 200) {
            if ($y -lt $minY) { $minY = $y }
        }
    }
}
$bmp.Dispose()
Write-Output "Min Y of minarets: $minY"
