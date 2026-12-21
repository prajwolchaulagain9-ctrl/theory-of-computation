"""Rebuild course content from the supplied handouts with python tools/course_assets.py."""
from pathlib import Path
import json, re
import pymupdf as pdf
from PIL import Image

root=Path(__file__).resolve().parents[1]
dest=root/'public'/'course'
def build():
    dest.mkdir(parents=True,exist_ok=True)
    docs={}
    for folder,pattern,prefix in [('lecture','L*.pdf','L'),('lab','lab*.pdf','B'),('solutions','lab*-solns.pdf','S')]:
        for path in sorted((root/folder).glob(pattern)):
            key=prefix+str(int(re.search(r'\d+',path.name)[0]))
            pages=docs[key]=[]
            with pdf.open(path) as doc:
                for p in doc:
                    page=p.number+1
                    scale=1600/max(p.rect.width,p.rect.height)
                    file=dest/f'{key}-{page}.webp'
                    if not file.exists():
                        pix=p.get_pixmap(matrix=pdf.Matrix(scale,scale),alpha=False)
                        Image.frombytes('RGB',(pix.width,pix.height),pix.samples).save(file,quality=88,method=2)
                    blocks=[b for b in p.get_text('blocks') if b[6]==0 and (prefix!='L' or b[2]>p.rect.width*.28)]
                    txt='\n'.join(b[4].strip() for b in blocks)
                    txt=re.sub(r'\s+',' ',txt).replace('ﬁ','fi').replace('ﬂ','fl')
                    pages.append(txt)
            print(key,len(pages),flush=True)
    (dest/'index.json').write_text(json.dumps(docs,ensure_ascii=False),encoding='utf8')

if __name__=='__main__':
    build()
