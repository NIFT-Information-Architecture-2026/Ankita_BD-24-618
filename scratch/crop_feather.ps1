Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Image]::FromFile("assets/charminar-reference-bg.png")

$cropX = 490
$cropY = 0
$cropW = 1024 - $cropX
$cropH = 585

$target = New-Object System.Drawing.Bitmap($cropW, $cropH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$srcBmp = New-Object System.Drawing.Bitmap($src)

# Copy with soft feather on the left edge
$featherWidth = 35.0

for ($y = 0; $y -lt $cropH; $y++) {
    for ($x = 0; $x -lt $cropW; $x++) {
        $origX = $cropX + $x
        $p = $srcBmp.GetPixel($origX, $y)
        
        $alpha = 1.0
        if ($x -lt $featherWidth) {
            $alpha = $x / $featherWidth
        }
        
        $newA = [int](255 * $alpha)
        $newColor = [System.Drawing.Color]::FromArgb($newA, $p.R, $p.G, $p.B)
        $target.SetPixel($x, $y, $newColor)
    }
}

$target.Save("assets/charminar-monument-right.png", [System.Drawing.Imaging.ImageFormat]::Png)
$target.Dispose()
$srcBmp.Dispose()
$src.Dispose()

Write-Output "Successfully generated assets/charminar-monument-right.png with feathered left edge!"
