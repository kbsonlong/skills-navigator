---
name: image-processing
description: 处理和转换图像文件，调整大小，应用滤镜，转换格式。
category: 媒体处理
license: MIT
compatibility: Requires imagemagick or similar tools
---

# Image Processing

基于 ImageMagick 的图像处理技能。

## 支持的操作

- **调整大小**: `convert input.jpg -resize 50% output.jpg`
- **格式转换**: `convert input.png output.jpg`
- **裁剪**: `convert input.jpg -crop 100x100+0+0 output.jpg`

## 注意事项

处理大文件时可能会消耗较多内存。
