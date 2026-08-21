# ย่อรูปในเล่มรายงานให้เหลือ 2 เท่าของความกว้างที่แสดงจริง (ราว 190 dpi บนกระดาษ A4)
# ต้นฉบับความละเอียดเต็มยังอยู่ครบใน docs/images/ ไม่ได้ถูกแตะ

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$htm = Join-Path $dir 'report-formal.htm'
$out = Join-Path $dir 'images\print'
New-Item -ItemType Directory -Force $out | Out-Null

$text = [System.IO.File]::ReadAllText($htm, [System.Text.Encoding]::UTF8)
$rx = [regex]'<img([^>]*?)src="(images/[^"]+)"([^>]*?)width="(\d+)"'
$matches = $rx.Matches($text)

$before = 0; $after = 0; $n = 0
$map = @{}

foreach ($m in $matches) {
  $rel = $m.Groups[2].Value
  $dispW = [int]$m.Groups[4].Value
  $srcPath = Join-Path $dir ($rel -replace '/', '\')
  if (-not (Test-Path $srcPath)) { Write-Output "MISSING $rel"; continue }

  $leaf = [System.IO.Path]::GetFileName($rel)
  $dstPath = Join-Path $out $leaf
  $before += (Get-Item $srcPath).Length

  $img = [System.Drawing.Image]::FromFile($srcPath)
  try {
    $targetW = [Math]::Min($img.Width, $dispW * 2)
    $targetH = [int][Math]::Round($img.Height * ($targetW / $img.Width))
    $bmp = New-Object System.Drawing.Bitmap($targetW, $targetH)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode  = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode    = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.SmoothingMode      = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.DrawImage($img, 0, 0, $targetW, $targetH)
    $g.Dispose()
    $bmp.Save($dstPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
  } finally { $img.Dispose() }

  $after += (Get-Item $dstPath).Length
  $map[$rel] = 'images/print/' + $leaf
  $n++
}

# ชี้ src ในไฟล์ HTML ไปยังรูปที่ย่อแล้ว
foreach ($k in $map.Keys) { $text = $text.Replace('src="' + $k + '"', 'src="' + $map[$k] + '"') }
[System.IO.File]::WriteAllText($htm, $text, (New-Object System.Text.UTF8Encoding($false)))

"resized {0} images: {1:N1} MB -> {2:N1} MB" -f $n, ($before/1MB), ($after/1MB)
