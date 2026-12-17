"""Build the offline preview from the project files using Python 3."""
import base64,re
from pathlib import Path
root=Path(__file__).resolve().parent
def read(name):
    return (root/name).read_text(encoding='utf-8')
html=read('index.html').replace('<link rel="stylesheet" href="style.css?v=101">','<style>'+read('style.css')+'</style>')
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>\n'+read(m[1].split('?')[0])+'\n</script>',html)
for image in (root/'assets').rglob('*.webp'):
    html=html.replace(image.relative_to(root).as_posix(),'data:image/webp;base64,'+base64.b64encode(image.read_bytes()).decode())
(root/'preview.html').write_text(html,encoding='utf-8')
