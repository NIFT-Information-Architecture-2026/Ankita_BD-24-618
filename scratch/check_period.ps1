Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap("assets/charminar-reference-bg.png")

$maxX = 0
for ($y = 280; $y -lt 430; $y++) {
    for ($x = 450; $x -lt 550; $x++) {
        $p = $bmp.GetPixel($x, $y)
        if ($p.R -lt 70 -and $p.G -lt 70 -and $p.B -lt 70) {
            if ($x -gt $maxX) { $maxX = $x }
        }
    }
}
$bmp.Dispose()
Write-Output "Max X of text: $maxX"
