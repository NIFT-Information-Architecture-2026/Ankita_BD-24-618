Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap("assets/charminar-reference-bg.png")

# Let's see the main building width. In the top half (minarets):
# Check non-background pixels where Y is between 100 and 300
$bgCol = $bmp.GetPixel(50, 50)
Write-Output "Background color at (50,50): R=$($bgCol.R), G=$($bgCol.G), B=$($bgCol.B)"

$minBuildX = 1024; $maxBuildX = 0;
for ($y = 100; $y -lt 500; $y += 5) {
    for ($x = 485; $x -lt $bmp.Width; $x += 5) {
        $p = $bmp.GetPixel($x, $y)
        # Check difference from background color
        $diff = [Math]::Abs($p.R - $bgCol.R) + [Math]::Abs($p.G - $bgCol.G) + [Math]::Abs($p.B - $bgCol.B)
        if ($diff -gt 35) {
            if ($x -lt $minBuildX) { $minBuildX = $x }
            if ($x -gt $maxBuildX) { $maxBuildX = $x }
        }
    }
}
$bmp.Dispose()
Write-Output "Building right bounds: X: $minBuildX to $maxBuildX"
