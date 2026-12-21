from pathlib import Path
import json
import re
import pymupdf
from PIL import Image


def test_course_coverage():
    folder = Path('public/course')
    data = json.loads((folder/'index.json').read_text(encoding='utf8'))
    expected = {}
    for directory, prefix in [('lecture', 'L'), ('lab', 'B'), ('solutions', 'S')]:
        for path in Path(directory).glob('*.pdf'):
            number = int(re.search(r'\d+', path.name)[0])
            with pymupdf.open(path) as document:
                expected[prefix+str(number)] = len(document)
    assert len(expected) == 18
    assert {key:len(value) for key,value in data.items()} == expected
    for key,count in expected.items():
        for n in range(1,count+1):
            with Image.open(folder/f'{key}-{n}.webp') as page:
                page.load()
                assert max(page.size)==1600
