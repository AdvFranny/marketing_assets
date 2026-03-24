from bs4 import BeautifulSoup

with open('edm_template.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f, 'html.parser')

sections = soup.find_all(class_='contentTitle_2')
for t in sections:
    print("Section Title:", t.get_text(strip=True))
    
spotlights = soup.find_all(string=lambda text: text and 'We’re officially kicking off 2026' in text)
if spotlights:
    print("Spotlight text found.")
