
from PIL import Image
from collections import Counter

def analyze_colors(image_path):
    img = Image.open(image_path)
    img = img.convert("RGBA")
    
    # Analyze corners (likely background)
    width, height = img.size
    corners = [
        (0, 0),
        (width-1, 0),
        (0, height-1),
        (width-1, height-1)
    ]
    
    print("Corner colors:")
    for x, y in corners:
        print(f"({x}, {y}): {img.getpixel((x, y))}")
        
    # Analyze most common colors
    print("\nMost common colors:")
    pixels = list(img.getdata())
    counter = Counter(pixels)
    for color, count in counter.most_common(10):
        print(f"{color}: {count}")

if __name__ == "__main__":
    analyze_colors('public/images/a_genera_un_logo_vecto.png')
