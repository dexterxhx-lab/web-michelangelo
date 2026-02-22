import re

file_path = 'src/data/products.ts'

with open(file_path, 'r') as f:
    content = f.read()

def fix_line(match):
    line = match.group(0)
    # Remove all spaces and quotes/backticks/variables to isolate the path
    # We expect something that contains "images/" ... ".png" or ".jpg"
    
    # Simple strategy: find the substring starting with 'images/' and ending with '.' extension + 3/4 chars
    # Checking existing lines:
    # They look like: image: ... /images/foo/bar.png ...
    
    # Clean up the line by removing spaces, quotes, ${ASSET_URL} etc
    clean_line = line.replace(' ', '').replace("'", "").replace('"', '').replace('`', '').replace('${ASSET_URL}', '')
    # Now valid line looks like: image:/images/category/file.png,
    # Or invalid: image:/images/cat-egory/fi-le.png,
    
    if '/images/' in clean_line:
        # Extract everything after /images/
        # clean_line might end with comma
        path_part = clean_line.split('/images/')[1]
        if path_part.endswith(','):
            path_part = path_part[:-1]
            
        return f"    image: `${{ASSET_URL}}/images/{path_part}`,"
    return line

# Regex to match lines starting with whitespace + image:
new_content = re.sub(r"^\s*image:.*$", fix_line, content, flags=re.MULTILINE)

with open(file_path, 'w') as f:
    f.write(new_content)

print("Fixed products.ts")
