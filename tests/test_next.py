"""Exercise the dev command and Next.js page with Edge, without a real key."""
import os
import shutil
import subprocess
import time
import socket
from playwright.sync_api import sync_playwright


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
            page.wait_for_selector('#demo')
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
