"""Regression checks. Run python _build/check.py [base-url] with Playwright and Chrome."""
from pathlib import Path
from urllib.parse import urljoin, urlparse
import json
import sys
import xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent
base = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173/'
origin = 'https://theomgdev.github.io'
pages = [urlparse(n.text).path for n in ET.parse(root/'sitemap.xml').findall('.//{*}loc')]
assert len(set(pages)) == len(pages) == 18
errors = []
anchors = {}
links = set()

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page(reduced_motion='reduce')
    page.set_default_timeout(10000)
    page.set_default_navigation_timeout(30000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
    def visit(path):
        page.goto(urljoin(base,path))
        page.evaluate('document.fonts.ready')
    for path in pages + ['/404.html']:
        visit(path)
        assert page.locator('html').get_attribute('lang')==('tr' if path.startswith('/tr/') else 'en')
        assert page.locator('h1').count()==1, path
        assert page.locator('link[rel=canonical]').get_attribute('href')==origin+path
        assert 'undefined' not in page.content(), path
        assert not any(word in page.content() for word in ['Evlog','Necmettin Erbakan']),path
        cover = page.locator('meta[property="og:image"]').get_attribute('content')
        assert (root / urlparse(cover).path.lstrip('/')).is_file(),cover
        if path!='/404.html':
            assert page.locator('link[hreflang]').count()==3
            assert urlparse(page.locator('.lang a').get_attribute('href')).path in pages
            assert json.loads(page.locator('script[type="application/ld+json"]').text_content())['@graph']
        anchors[path] = page.locator('[id]').evaluate_all('els => els.map(el=>el.id)')
        assert len(set(anchors[path]))==len(anchors[path]),path
        for href in page.locator('a[href]').evaluate_all('els=>els.map(e=>e.getAttribute("href"))'):
            if href.startswith(('#','/')):
                links.add(urljoin(origin+path,href))
        for w in [320,390,768,1024,1440]:
            page.set_viewport_size({'width':w,'height':850})
            overflow=page.evaluate('document.documentElement.scrollWidth - innerWidth')
            if overflow>1: errors.append((path,w,'overflow',overflow))
        print(path, 'checked')
    for url in sorted(links):
        u = urlparse(url)
        if u.path.endswith('.pdf'):
            response=page.request.get(urljoin(base,u.path))
            assert response.ok and response.body().startswith(b'%PDF'),url
        else:
            assert u.path in anchors and (not u.fragment or u.fragment in anchors[u.path]),url
    page.set_viewport_size({'width':390,'height':850})
    for home,archive,ai,game in [('/','/projects/','/ai-engineering/','/projects/sancak/'),
                                 ('/tr/','/tr/projeler/','/tr/yapay-zeka/','/tr/projeler/sancak/')]:
        visit(home)
        page.click('#hamburger')
        page.click('#menu a[href="#services"]')
        assert page.url.endswith('#services') and not page.is_visible('#menu')
        page.click('[data-zoom]')
        assert page.is_visible('dialog')
        page.keyboard.press('Escape')
        assert not page.is_visible('dialog')
        assert page.locator('#contact a[href^="mailto:"]').count()==4
        assert page.eval_on_selector('canvas','c=>c.getContext("2d").getImageData(0,0,c.width,c.height).data.some(v=>v)')
        visit(archive+'?filter=demo')
        assert page.locator('.record:visible').count()==7
        page.click('[data-filter="all"]')
        assert page.locator('.record:visible').count()==43
        page.click('[data-filter="earlier"]')
        assert page.locator('.record:visible').count()==12
        page.fill('input[type="search"]','altigen')
        assert page.locator('.record:visible').count()==1
        page.click('[data-filter="all"]')
        page.fill('input[type="search"]','odyssNET')
        assert page.locator('.record:visible').count()>=1
        page.fill('input[type="search"]','zzz-no-match')
        assert page.is_visible('#empty')
        visit(archive+'kentin-hikayeleri/')
        signal = page.locator('[data-signal]')
        stops = page.locator('[data-story]')
        result = page.locator('.reader output')
        stops.first.click()
        signal.click()
        assert signal.get_attribute('aria-checked')=='false'
        stops.last.click()
        assert stops.last.get_attribute('data-story') not in result.inner_text()
        stops.first.click()
        assert stops.first.get_attribute('data-story') in result.inner_text()
        page.click('[data-clear]')
        assert signal.get_attribute('aria-checked')=='true' and not page.locator('.stops .saved').count()
        visit('/story/#life' if home=='/' else '/tr/hikayem/#life')
        assert page.locator('.lang a').get_attribute('href').endswith('#life')
        assert page.locator('.history article').count()==11
        visit('/cv/' if home=='/' else '/tr/ozgecmis/')
        assert 'Kentin Hikayeleri' in page.locator('.resume article').first.inner_text()
        assert 'OmniRoute' in page.locator('.resume').inner_text()
        visit(ai)
        output=page.locator('form output')
        submit=page.locator('button[type=submit]')
        samples=page.locator('[data-sample]')
        for attempt in [[2],[0,2],[1,0]]:
            page.click('[type=reset]')
            for i in attempt:
                samples.nth(i).click()
                submit.click()
            assert submit.is_disabled()
            assert ('96' in output.text_content())==(attempt[-1]!=2)
        visit(game)
        page.focus('input[type=range]')
        page.keyboard.press('ArrowRight')
        assert '49%' in page.get_attribute('.sk-split','style')
    browser.close()
assert not errors,errors
print(len(pages)+1,'pages, 5 widths,',len(links),'local links, interactions passed')
