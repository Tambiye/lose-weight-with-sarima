import re
import sys

def increase_font_weight(match):
    weight_str = match.group(1)
    
    # Check if it's a number
    if weight_str.isdigit():
        weight = int(weight_str)
        # Increase by 100, max 900 (or 1000 if already 900+)
        new_weight = min(weight + 100, 1000) if weight < 1000 else 1000
        return f"font-weight: {new_weight};"
    else:
        # Keyword mapping
        weight_map = {
            'lighter': 'normal',
            'normal': '500',  # 400 -> 500
            'medium': '600',  # 500 -> 600
            'semibold': '700', # 600 -> 700
            'bold': '800',    # 700 -> 800
            'bolder': '900',  # 800 -> 900
            'black': '900'
        }
        new_weight = weight_map.get(weight_str.lower(), weight_str)
        return f"font-weight: {new_weight};"

def main():
    file_path = r"c:\Users\HP\Desktop\lose-weight-with-sarima\src\App.css"
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    # Regex to match 'font-weight: <value>;' (allowing spaces)
    pattern = re.compile(r'font-weight:\s*([a-zA-Z0-9]+)\s*;')
    
    new_content = pattern.sub(increase_font_weight, content)
    
    with open(file_path, "w", encoding="utf-8") as f:
        f.write(new_content)
        
    print("Successfully updated font weights in App.css")

if __name__ == "__main__":
    main()
