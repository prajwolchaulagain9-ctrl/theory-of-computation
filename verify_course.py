from pathlib import Path
from playwright.sync_api import sync_playwright
def test_course():
  with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge')
    a=b.new_page()
    errors=[]
    a.on('pageerror',lambda e:errors.append(e))
    a.goto(Path('index.html').resolve().as_uri())
    assert '70 / 70' in a.evaluate('''() => {
    for(let j=0;j<10;j++){show(j);if(!demo.innerText)throw Error(j);videos(j)}
    show(2);for(let n=0;n<4;n++){build(n);solveDFA();if(!witness.innerText.includes('Equivalent'))throw Error(n)}
    room();begin(ids);for(let k of ids){document.querySelector('.c0').click();result.querySelector('button').click()}
    return quiz.innerText
    }''')
    a.evaluate('show(2)')
    a.get_by_role("button",name="Step →").click()
    assert a.locator('#demo svg circle').count()==3
    assert 'Odd' in a.locator('.screen').inner_text()
    a.evaluate("room();begin([1,2]);document.querySelector('.c1').click()")
    a.reload()
    assert a.evaluate('wrong(1)')
    a.set_viewport_size(dict(width=375,height=800))
    widths=a.evaluate('() => lessons.map((l,k)=>{show(k);return document.body.scrollWidth})')
    assert max(widths)<=375, widths
    assert not errors

def test_tutor(monkeypatch):
    import json, threading, tutor
    from io import BytesIO
    requests=[]
    class Mock:
        def open(self,req,timeout):
            data=json.loads(req.data)
            requests.append(data)
            task=json.loads(data['messages'][1]['content'])
            answer='Check the loop'
            if task['mode']=='quiz':
                answer=json.dumps(dict(question='Choose one', options=['a','b','c','d'], correct=1, explanation='Example'))
            return BytesIO(json.dumps(dict(choices=[dict(message=dict(content=answer))])).encode())
    monkeypatch.setattr(tutor,'build_opener',lambda *args:Mock())
    with tutor.ThreadingHTTPServer(('127.0.0.1',8765),tutor.Handler) as server:
        server.key='mock-secret'
        threading.Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as p:
                b=p.chromium.launch(channel='msedge')
                a=b.new_page()
                a.set_default_timeout(5000)
                a.goto('http://127.0.0.1:8765/')
                a.get_by_text('Personal tutor',exact=False).first.click()
                a.fill('#query','explain')
                a.get_by_text('Ask tutor',exact=True).click()
                a.wait_for_selector('#chat p:text("Check the loop")')
                a.get_by_text('Generate MCQ').click()
                a.locator('#fresh button').first.click()
                assert 'Example' in a.inner_text('#fresh')
                a.locator('section textarea').first.fill('My solution')
                a.get_by_text('Check my reasoning').first.click()
                a.wait_for_selector('#advice0 p:text("Check the loop")')
                a.locator('.c1').click()
                a.get_by_text('Explain my choice with AI').click()
                a.wait_for_selector('#result p:text("Check the loop")')
                assert all(r['model']=='deepseek-v4.1-flash' for r in requests)
                assert 'mock-secret' not in a.content()
        finally:
            server.shutdown()
