"""Rebuild the browser-readable document index from the original Word files."""
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as ET
import json
root = Path(__file__).resolve().parents[1]
ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
items = []
for path in sorted((root / 'src/assets/sendme-docs').glob('*.docx')):
    with ZipFile(path) as archive:
        xml = ET.fromstring(archive.read('word/document.xml'))
    paragraphs = []
    for p in xml.findall('w:body/w:p', ns):
        value = ''.join(t.text or '' for t in p.findall('.//w:t', ns))
        if not value: continue
        style = p.find('w:pPr/w:pStyle', ns)
        paragraphs.append({'style': style.get('{'+ns['w']+'}val') if style is not None else 'Normal', 'text': value})
    title = next(p['text'] for p in paragraphs if p['style'] == 'Heading1')
    items.append({'id': path.stem.split('_')[0], 'slug': path.stem[3:].lower().replace('_','-'), 'filename': path.name, 'title': title.split('. ',1)[1], 'paragraphs': paragraphs})
(root/'src/data/sendmeDocuments.json').write_text(json.dumps(items, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print(f'Indexed {len(items)} documents')
