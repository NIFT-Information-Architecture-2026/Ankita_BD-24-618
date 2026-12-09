Add-Type -AssemblyName System.Drawing

$src = [System.Drawing.Image]::FromFile("assets/charminar-reference-bg.png")

# The image is 1024 wide by 585 tall.
# Let's inspect the right portion: where Charminar stands.
# In standard landscape 1024x585, Charminar typically occupies the right half (e.g. from x=450 to 1024 or x=500 to 1024).
# We can create a cropped Charminar image for the right side landmark background:
# Crop rectangle: x=500, y=0, width=524, height=585
$cropRect = New-Object System.Drawing.Rectangle(480, 0, 544, 585)
$target = New-Object System.Drawing.Bitmap(544, 585)
$g = [System.Drawing.Graphics]::FromImage($target)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($src, 0, 0, $cropRect, [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose()

$target.Save("assets/charminar-monument-right.png", [System.Drawing.Imaging.ImageFormat]::Png)
$target.Dispose()
$src.Dispose()
Write-Output "Successfully saved assets/charminar-monument-right.png"
