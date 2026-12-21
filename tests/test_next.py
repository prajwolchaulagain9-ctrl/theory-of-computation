"""Exercise the dev command and Next.js page with Edge, without a real key."""
import os
import shutil
import subprocess
import time
import socket
from pathlib import Path
from playwright.sync_api import sync_playwright

def test_vercel_buttons():
    origin='https://theory-of-computation-nine.vercel.app'
    with sync_playwright() as p:
        browser=p.chromium.launch(channel='msedge')
        page=browser.new_page()
        page.set_default_timeout(5000)
        page.route(origin+'/',lambda route: route.fulfill(
            content_type='text/html; charset=utf-8',body=Path('index.html').read_bytes()))
        page.route(origin+'/tutor',lambda route: route.fulfill(json={'text':'**Check parity.** All three numbers are even.\n\n1. Add two even numbers.\n2. Check the remainder modulo `2`.\n\n**Next step:** Can you reach 9? <b>Test</b>'}))
        page.goto(origin+'/')
        assert page.get_by_role('button',name='AI hint').count()==3
        page.locator('section textarea').first.fill('All the numbers are even.')
        page.get_by_text('Check my reasoning',exact=True).first.click()
        page.wait_for_selector('#advice0 strong:text("Check parity.")')
        assert page.locator('#advice0 li').count()==2
        assert page.locator('#advice0 .next-step').is_visible()
        assert page.locator('#advice0 b').count()==0
        assert page.locator('#advice0 code').inner_text()=='2'
        assert page.get_by_role('button',name='Copy tutor response').is_visible()
        for width in [375,1280]:
            page.set_viewport_size(dict(width=width,height=820))
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert page.locator('#advice0 .reply').evaluate('node=>node.scrollWidth<=node.clientWidth')
        page.locator('.c1').click()
        assert page.get_by_text('Explain my choice with AI').is_visible()
        browser.close()


def test_next_dev():
    url = 'http://127.0.0.1:8765'
    proc = subprocess.Popen([shutil.which('npm.cmd'), 'run', 'dev'],
        creationflags=subprocess.CREATE_NO_WINDOW,
        env={**os.environ, 'NVIDIA_API_KEY': ''})
    try:
        for _ in range(90):
            assert proc.poll() is None
            try:
                with socket.create_connection(('127.0.0.1',8765),timeout=1):
                    break
            except OSError:
                time.sleep(1)
        with sync_playwright() as p:
            browser=p.chromium.launch(channel='msedge')
            page=browser.new_page()
            errors=[]
            page.on('pageerror',lambda e: errors.append(str(e)))
            page.goto(url,timeout=120000)
            page.wait_for_selector('.chapter')
            assert page.locator('.sheet img').count()==0
            page.click('#coachBubble')
            page.fill('#coachInput','Should I eat pizza?')
            page.click('#coachSend')
            page.wait_for_selector('#coachLog .reply-body',timeout=60000)
            assert 'Theory of Computation' in page.inner_text('#coachLog')
            page.click('#coachClose')
            page.click('#courseNav')
            page.wait_for_selector('.chapter')
            assert page.locator('.chapter').count()==7
            page.fill('.searchbox','Busy Beaver')
            assert page.locator('#matches button').count()>0
            page.fill('.searchbox','')
            page.get_by_text('Functions & graphs',exact=True).click()
            page.wait_for_selector('#board')
            assert page.locator('#board g').count()==20
            page.locator('#board g').first.click()
            assert '1 / 20' in page.inner_text('#board')
            page.fill('#work','Testing graph')
            page.reload()
            page.wait_for_selector('#work')
            assert page.input_value('#work')=='Testing graph'
            page.evaluate("openActivity('B4-2')")
            assert not page.locator('.sheet img').count()
            page.get_by_text('Original solution notes').click()
            page.wait_for_function("document.querySelector('.sheet img')?.naturalWidth>0")
            assert 'S4-4.webp' in page.locator('.sheet img').get_attribute('src')
            page.set_viewport_size(dict(width=375,height=800))
            assert page.evaluate("""() => {
              if(bank.some(q=>q.length>6||q.length<5))throw Error('bank')
              for(const a of activities){
                openActivity(a.id)
                if(document.querySelector('.sheet img')||!a.answer||!a.task||document.documentElement.scrollWidth>375) throw Error(a.id)
                if(!a.lab)continue
                if(document.querySelectorAll('.labCheck button').length!==3) throw Error(a.id)
                document.querySelector('.labCheck button').click()
                if(!document.querySelector('.labCheck output').textContent) throw Error(a.id)
              }
              return activities.length
            }""")==62
            page.set_viewport_size(dict(width=375,height=800))
            page.click('#coachBubble')
            assert page.locator('#coachWindow').evaluate('node=>node.getBoundingClientRect().right<=innerWidth')
            page.keyboard.press('Escape')
            assert page.locator('#coachWindow').is_hidden()
            page.set_viewport_size(dict(width=1280,height=800))
            page.evaluate("show(0)")
            page.get_by_text('Personal tutor',exact=False).first.click()
            page.route('**/tutor',lambda route: route.fulfill(
                status=403,json={'error':'NVIDIA denied access.'}))
            page.fill('#query','Explain')
            page.get_by_text('Ask tutor',exact=True).click()
            page.wait_for_selector('#chat p:text("denied access")')
            page.get_by_text('Generate MCQ',exact=True).click()
            page.get_by_text('Try a built-in question instead',exact=True).click()
            page.locator('#fresh .choice').first.click()
            assert page.locator('#fresh .choice:disabled').count() >= 3
            assert 'denied access' in page.inner_text('#fresh')
            page.locator('#nav button').filter(has_text='DFA basics').click()
            page.get_by_role('button',name='Step →').click()
            assert 'Odd' in page.locator('.screen').inner_text()
            assert not errors
            browser.close()
    finally:
        if proc.poll() is None:
            subprocess.run(['taskkill','/T','/F','/PID',str(proc.pid)],check=True)
            proc.wait(timeout=10)
