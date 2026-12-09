Add-Type -AssemblyName System.Drawing
$filePath = "assets/charminar-reference-bg.png"
$img = [System.Drawing.Image]::FromFile($filePath)
Write-Output "Dimensions: $($img.Width) x $($img.Height)"
$img.Dispose()
