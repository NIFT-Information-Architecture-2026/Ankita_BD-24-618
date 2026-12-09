Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap("assets/charminar-reference-bg.png")

# Find bounding box of dark pixels (text is black/dark charcoal, background is warm peach)
# Dark pixels have low R, G, B e.g. < 60
$minX = 1024; $maxX = 0; $minY = 585; $maxY = 0;

for ($y = 0; $y -lt $bmp.Height; $y += 2) {
    for ($x = 0; $x -lt 550; $x += 2) {
        $p = $bmp.GetPixel($x, $y)
        # Check if it's very dark (the black text "Explore Hyderabad at your pace.")
        if ($p.R -lt 70 -and $p.G -lt 70 -and $p.B -lt 70) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}
$bmp.Dispose()

Write-Output "Text bounds in left half: X: $minX to $maxX, Y: $minY to $maxY"
