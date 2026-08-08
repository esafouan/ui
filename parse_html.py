import os
from bs4 import BeautifulSoup

with open("Dino Lilaf Amigurumi Pattern_ Free Baby Dinosaur Crochet Toy.html", "r", encoding="utf-8") as f:
    soup = BeautifulSoup(f, 'html.parser')

# Find the main content area
article = soup.find('article') or soup.body

# Extract text with newlines
text_content = article.get_text(separator='\n\n', strip=True)

with open("parsed_pattern.txt", "w", encoding="utf-8") as f:
    f.write(text_content)
