import sys
from PIL import Image
import math

def distance(c1, c2):
    return math.sqrt(sum((a - b) ** 2 for a, b in zip(c1[:3], c2[:3])))

def process_logo(input_path, output_path):
    im = Image.open(input_path).convert("RGBA")
    data = im.load()
    width, height = im.size
    
    bg_color = data[0, 0]
    
    # Make near-background pixels transparent
    threshold = 30
    for y in range(height):
        for x in range(width):
            if distance(data[x, y], bg_color) < threshold:
                data[x, y] = (255, 255, 255, 0)
                
    # Get bounding box of non-transparent pixels
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
        
    # Resize to fit 250x42
    target_width = 250
    target_height = 42
    
    ratio_w = target_width / im.width
    ratio_h = target_height / im.height
    ratio = min(ratio_w, ratio_h)
    
    new_size = (int(im.width * ratio), int(im.height * ratio))
    im = im.resize(new_size, Image.Resampling.LANCZOS)
    
    im.save(output_path, "PNG")
    print(f"Resized to {new_size} and saved to {output_path}")

if __name__ == '__main__':
    # Trying the larger file which is more likely the correct one
    process_logo("/Users/el-mahdisafouane/Downloads/Y rnIdeas.png", "/Users/el-mahdisafouane/Desktop/bookworm-light-astro/public/images/logo.png")
