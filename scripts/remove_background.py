
from PIL import Image

def remove_checkerboard(image_path, output_path):
    img = Image.open(image_path)
    img = img.convert("RGBA")
    datas = img.getdata()

    new_data = []
    # Define thresholds for white and gray checkerboard
    # White: (255, 255, 255)
    # Gray: approx (204, 204, 204) or similar light gray
    
    for item in datas:
        # Calculate brightness
        brightness = (item[0] + item[1] + item[2]) / 3
        
        # Target DARK background (Corner analysis showed ~17,17,17)
        if brightness < 48:
            # Very dark background (~42) -> Transparent
            new_data.append((0, 0, 0, 0))
        elif brightness < 80:
            # Transition zone (antialiasing for dark edges)
            # Scale alpha from 0 (at 48) to 255 (at 80)
            alpha = int(255 * (brightness - 48) / (80 - 48))
            new_data.append((item[0], item[1], item[2], alpha))
        else:
            # Keep logo content opaque
            new_data.append((item[0], item[1], item[2], 255))

    img.putdata(new_data)
    img.save(output_path, "PNG")
    print(f"Saved transparent image to {output_path}")

if __name__ == "__main__":
    remove_checkerboard('public/images/a_genera_un_logo_vecto.png', 'public/images/logo-processed.png')
