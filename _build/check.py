"""Regression checks. Run python _build/check.py [base-url] with Playwright and Chrome."""
from pathlib import Path
from urllib.parse import urljoin, urlparse, urldefrag
from datetime import date
from urllib.robotparser import RobotFileParser
import json
import re
import sys
import xml.etree.ElementTree as ET
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent
base = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173/'
origin = 'https://cahitkarahan.com'
pages = [urlparse(n.text).path for n in ET.parse(root/'sitemap.xml').findall('.//{*}loc')]
assert len(set(pages)) == len(pages) == 38
errors = []
anchors = {}
links = set()

def luminance(rgb):
    channels = [int(c)/255 for c in re.fullmatch(r'rgb\((\d+), (\d+), (\d+)\)', rgb).groups()]
    linear = [c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4 for c in channels]
    return sum(w*c for w,c in zip((.2126,.7152,.0722), linear))

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    # Inspect the served, unhydrated pages as a crawler would.
    static = browser.new_page(java_script_enabled=False)
    def fetch(path):
        response = static.request.get(urljoin(base, path))
        assert response.ok, (path, response.status)
        return response.text()
    robots = RobotFileParser()
    robots.parse(fetch('/robots.txt').splitlines())
    assert set(robots.site_maps()) == {origin+'/sitemap.xml', origin+'/sitemap-projects.xml'}
    ns = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
    def read_map(path, index=False):
        doc = ET.fromstring(fetch(path))
        assert doc.tag == ns+('sitemapindex' if index else 'urlset'), path
        rows = doc.findall(ns+('sitemap' if index else 'url'))
        records = {row.findtext(ns+'loc'):row for row in rows}
        assert records and len(doc) == len(records) == len(rows), path
        for url, row in records.items():
            parsed = urlparse(url)
            site = 'https://'+parsed.netloc
            assert site == origin or re.fullmatch(r'https://[a-z0-9-]+\.cahitkarahan\.com', site), url
            assert url == site+parsed.path, url
            assert robots.can_fetch('Googlebot',url), url
            if row.findtext(ns+'lastmod'):
                assert date.fromisoformat(row.findtext(ns+'lastmod')) <= date.today(), url
        return records
    sitemap = read_map('/sitemap.xml')
    urls = set(sitemap)
    assert urls == {origin+p for p in pages}
    alternates = {}
    for url,row in sitemap.items():
        refs = row.findall('{http://www.w3.org/1999/xhtml}link')
        refs_by_lang = {ref.get('hreflang'):ref.get('href') for ref in refs if ref.get('rel')=='alternate'}
        assert len(refs)==3 and set(refs_by_lang)=={'tr','en','x-default'}, url
        assert refs_by_lang['x-default']==refs_by_lang['en'], url
        assert refs_by_lang['tr' if url.startswith(origin+'/tr/') else 'en']==url, url
        alternates[url] = refs_by_lang
    assert all(alternates[target]==refs for refs in alternates.values() for target in refs.values())
    children = set(read_map('/sitemap-projects.xml', index=True))
    children.remove(origin+'/sitemap-demos.xml')
    dedicated = {s.removesuffix('sitemap.xml') for s in children}
    demos = set(read_map('/sitemap-demos.xml'))
    assert not demos & dedicated and not (demos | dedicated) & urls
    if base.rstrip('/') == origin:
        seen = urls | demos
        for child in children:
            items = set(read_map(child))
            parent = child.removesuffix('sitemap.xml')
            assert parent in items and all(item.startswith(parent) for item in items), child
            assert not seen & items, child
            seen.update(items)
        print(len(seen), 'unique URLs across all published sitemaps')
    for bot in ['OAI-SearchBot','Googlebot','Bingbot','Claude-SearchBot','PerplexityBot']:
        assert all(robots.can_fetch(bot, u) for u in urls | {origin+'/llms.txt'}), bot
        assert not robots.can_fetch(bot, origin+'/hermes/'), bot
    guide = fetch('/llms.txt')
    assert guide.startswith('# Cahit Karahan')
    entries = re.findall(r'^- \[.+?\]\((https://[^)]+)\)', guide, re.M)
    assert len(entries)==len(set(entries)) and urls <= set(entries)
    for home in ['/', '/tr/']:
        static.goto(urljoin(base, home))
        data = json.loads(static.locator('script[type="application/ld+json"]').text_content())['@graph']
        teamwork = '/teams/' if home=='/' else '/tr/ekiple-calisma/'
        assert static.locator('.hero-actions a[href="'+teamwork+'"]').count()==1
        services = [obj for obj in data if obj['@type']=='Service']
        assert len(services)==2
        for service in services:
            path = urlparse(service['url']).path
            assert path.startswith(home) and service['url'] in urls
            static.goto(urljoin(base, path))
            graph = json.loads(static.locator('script[type="application/ld+json"]').text_content())['@graph']
            assert next(obj for obj in graph if obj['@type']=='WebPage')['mainEntity']==service
            assert service['provider']['@id']==origin+'/#person'
            assert 'Cahit Karahan' in static.locator('.lead').inner_text()
            assert static.locator('#questions article').count()==3
            assert static.locator('#evidence a').first.get_attribute('href') in entries
            assert static.locator('#contact a[href^="mailto:"]').count()
        static.goto(urljoin(base,teamwork))
        colors = static.locator('#teaching pre code').evaluate(
            'el => [getComputedStyle(el).color, getComputedStyle(el.closest("pre")).backgroundColor]')
        dark, light = sorted(map(luminance, colors))
        ratio = (light+.05)/(dark+.05)
        assert ratio >= 4.5, (teamwork, 'code contrast', colors, ratio)
        assert static.locator('#lead a[href*="kentin-hikayeleri"]').count()==1
        assert static.locator('a[href*="/pull/"]').count()==2
        counts=[]
        for i in range(3):
            static.locator('label[for="width-%d"]'%i).click()
            assert static.locator('.wall-view:visible').count()==1
            counts.append(int(static.locator('.wall-view:visible b').inner_text().split()[0]))
        assert 0 < counts[0] < counts[1] < counts[2] < 54*36
        static.keyboard.press('ArrowLeft')
        assert static.locator('#width-1').is_checked()
        static.goto(urljoin(base,home+('videos/' if home=='/' else 'videolar/')))
        assert static.locator('.film-row').count()==3
        assert static.locator('.chapters a').count()==14
        assert static.locator('.reel-links a').count()==9
        for a in static.locator('.chapters a').all():
            minutes, seconds=map(int,a.locator('time').inner_text().split(':'))
            assert a.get_attribute('href').endswith('?t='+str(60*minutes+seconds))
        static.goto(urljoin(base,home+'koz/'))
        assert static.locator('.koz-gallery li a').count()==8
        assert static.locator('#twins a[href="https://youtu.be/s941Rt5T614?t=906"]').count()==1
        play='https://koz.cahitkarahan.com/'+('?lang=en' if home=='/' else '')
        assert static.locator(f'.reel .first-take .btn[href="{play}"]').count()==1
        assert static.locator('.reel .beta-note').inner_text().find('50')>=0
        cuts=static.locator('.reel .cut')
        for cut in cuts.all():
            assert cut.locator('a[href*="/shorts/"]').count()==1
            assert cut.locator('a[href*="/reel/"]').count()==1
            assert cut.locator('a[href*="/video/"]').count()==1
            minutes,seconds=map(int,cut.locator('time').inner_text().split(':'))
            assert cut.locator('a.skipto').get_attribute('href').endswith('?t='+str(minutes*60+seconds))
        assert static.locator('.reel .follow a[rel=me]').count()==3
        static.goto(urljoin(base,home+'odyssnet/'))
        results=static.locator('main').inner_text().replace(',','.')
        assert '1.854' not in results and '1.078' in results and '1.247' in results
        report='2026-12-23-scale-20m'+('_TR' if home=='/tr/' else '')+'.md'
        assert static.locator(f'a[href$="{report}"]').count()==1
        research = '/research/' if home=='/' else '/tr/arastirma/'
        static.goto(urljoin(base,research))
        assert static.locator('.rs-paper').count()==3
        assert static.locator('.rs-view:visible b').all_text_contents()==['9','195']
        static.locator('label[for=rs-100]').click()
        assert static.locator('.rs-view:visible b').all_text_contents()==['3','22']
        static.goto(urljoin(base,'/projects/freelance/' if home=='/' else '/tr/projeler/bagimsiz-isler/'))
        assert len(set(static.locator('a[href^="https://theomgdev.itch.io/"]').evaluate_all('els=>els.map(e=>e.href)')))>=13
        for name in ['azade','cab','winch','service','roadside']:
            static.locator('label[for=cam-'+name+']').click()
            assert static.locator('.camera-view:visible').get_attribute('src')=='/assets/studio/'+name+'.webp'
            static.locator('.camera-view:visible').evaluate('img=>img.decode()')
        assert static.locator('#assets').count()==1
        static.goto(urljoin(base, '/demos/' if home=='/' else '/tr/demolar/'))
        assert static.locator('.demo-grid .screen:visible').count()==16
        if home=='/':
            gallery = static.locator('.demo-grid a.screen').evaluate_all('els=>els.map(e=>e.href)')
            assert {urldefrag(url).url.removesuffix('?lang=en') for url in gallery} == demos | dedicated
        assert not static.locator('[data-enlarge]:visible,.demo-nav:visible').count()
    static.close()
    print('Crawl policy, sitemap, llms.txt and four JS-free service pages passed')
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
            assert page.locator('link[rel=describedby]').get_attribute('href')=='/llms.txt'
            assert 'noindex' not in page.locator('meta[name=robots]').get_attribute('content')
            refs = page.locator('link[hreflang]')
            assert refs.count()==3
            assert dict(refs.evaluate_all('els=>els.map(e=>[e.hreflang,e.href])')) == alternates[origin+path], path
            assert urlparse(page.locator('.lang a').get_attribute('href')).path in pages
            assert json.loads(page.locator('script[type="application/ld+json"]').text_content())['@graph']
        anchors[path] = page.locator('[id]').evaluate_all('els => els.map(el=>el.id)')
        assert len(set(anchors[path]))==len(anchors[path]),path
        for href in page.locator('a[href]').evaluate_all('els=>els.map(e=>e.getAttribute("href"))'):
            if href.startswith(('#','/')):
                links.add(urljoin(origin+path,href))
        if path in ('/koz/', '/tr/koz/'):
            assert page.locator('.reel .cut').count()==3
            page.set_viewport_size({'width':390,'height':820})
            opener=page.locator('.koz-gallery li a').first
            opener.click()
            counter=page.locator('.koz-gallery dialog[open] output')
            assert counter.inner_text()=='1 / 8'
            page.keyboard.press('ArrowLeft')
            assert counter.inner_text()=='8 / 8'
            page.locator('.koz-gallery dialog img').evaluate('img=>img.decode()')
            page.locator('.koz-gallery [data-step="1"]').click()
            assert counter.inner_text()=='1 / 8'
            page.keyboard.press('Escape')
            assert opener.evaluate('a=>a===document.activeElement')
            assert page.locator('.reel a[href*="/shorts/"], .reel a[href*="/reel/"], .reel a[href*="/video/"]').count()==10
            assert page.locator('.first-take a[href="https://youtu.be/7dzJgiPcKS0"]').count()==2
            assert page.locator('meta[property="og:image"]').get_attribute('content').endswith('/assets/img/demos/koz-tr.jpg' if path.startswith('/tr/') else '/assets/img/demos/koz.jpg')
        for w in [320,390,768,1024,1440]:
            page.set_viewport_size({'width':w,'height':850})
            overflow=page.evaluate('document.documentElement.scrollWidth - innerWidth')
            if overflow>1: errors.append((path,w,'overflow',overflow))
        print(path, 'checked')
    for url in sorted(links):
        u = urlparse(url)
        if u.path.startswith(('/assets/img/studio/','/assets/img/dreams/','/assets/img/demos/','/assets/img/koz/')) or u.path=='/assets/retiarius.csv':
            assert (root/u.path.lstrip('/')).is_file(),url
        elif u.path.endswith('.pdf'):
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
        addresses = ['cahit@cahitkarahan.com', 'cksoftwaresystems@gmail.com']
        assert page.locator('#contact .email a').all_text_contents() == addresses
        for address in addresses:
            assert page.locator(f'#contact .email a[href="mailto:{address}"] + button[data-copy="{address}"]').count()==1
        assert page.locator('#contact .route[href^="mailto:cahit@cahitkarahan.com?"]').count()==4
        assert page.eval_on_selector('canvas','c=>c.getContext("2d").getImageData(0,0,c.width,c.height).data.some(v=>v)')
        assert page.locator('.build-notes article').count()==3
        for slug in ['charlie7','the-key','dollarbars']:
            visit(archive+slug+'/')
            assert page.locator('.measure').is_visible()
            assert page.locator('.project-study a[href^="mailto:"]').count()==1
        for index, size in [(1,12),(0,6)]:
            page.locator('.bar-switch button').nth(index).click()
            assert page.locator('.bar-grid i').count()==size
        demos='/demos/' if home=='/' else '/tr/demolar/'
        visit(demos)
        targets=page.locator('.demo-grid .screen').evaluate_all('els=>els.map(a=>a.href)')
        assert len(set(targets))==16
        assert targets[0]=='https://koz.cahitkarahan.com/'+('?lang=en' if home=='/' else '')
        assert not page.locator('#koz a[href*="github.com"]').count()
        argus='https://argussecondeye.cahitkarahan.com/'+('' if home=='/' else 'tr/')
        assert argus+'#network' in targets
        assert page.locator(f'#Argus-Second-Eye .links a[href="{argus}"]').count()==1
        page.locator('.screen img').evaluate_all(
            "imgs=>Promise.all(imgs.map(i=>{i.loading='eager';return i.decode()}))")
        for topic,count in [('models',4),('tools',4),('papers',3),('charts',2),('games',3)]:
            page.click(f'[data-topic-button="{topic}"]')
            assert page.locator('.demo-grid article:visible').count()==count
            assert page.locator('.demo-nav output').inner_text()==f'{count} / 16'
        page.reload()
        assert page.locator('.demo-grid article:visible').count()==3
        page.locator('#sancak [data-enlarge]').click()
        page.keyboard.press('ArrowLeft')
        assert page.locator('.demo-viewer a').get_attribute('href')==targets[0]
        page.keyboard.press('ArrowRight')
        assert page.locator('#shot-title').inner_text()=='Sancak'
        page.keyboard.press('Escape')
        assert page.locator('#sancak [data-enlarge]:focus').count()
        translated = '/tr/demolar/' if home=='/' else '/demos/'
        page.click('.lang a')
        page.wait_for_url(urljoin(base,translated)+'?topic=games')
        page.locator('.demo-grid[data-topic="games"]').wait_for(state='visible')
        assert page.url.endswith('?topic=games') and page.locator('.demo-grid article:visible').count()==3
        visit(archive+'?filter=demo')
        assert page.locator('.record:visible').count()==16
        assert page.locator('.record:visible a[href="https://theomgdev.itch.io/sancak"]').count()==1
        for target in targets:
            assert page.locator(f'.record:visible .links a[href="{target}"]').count()==1, target
        page.click('[data-filter="all"]')
        assert page.locator('.record:visible').count()==77
        page.click('[data-filter="wip"]')
        assert page.locator('.record:visible').count()==24
        page.locator('.record:visible h2 a').first.click()
        assert page.url.endswith('#retiarius')
        assert page.locator('.notes article a[href^="mailto:"]').count()==24
        assert page.locator('.lang a').get_attribute('href').endswith('#retiarius')
        assert '92.79' in page.locator('[data-results]:visible').inner_text().replace(',','.')
        for level in ['25','75','50']:
            page.click('[data-level="'+level+'"]')
            assert page.locator('[data-results]:visible').count()==1
            current=page.locator('[data-results]:visible')
            assert current.get_attribute('data-results')==level
            value={'25':'98.30','50':'92.79','75':'82.32'}[level]
            assert value in current.locator('p').inner_text().replace(',','.')
        page.click('.retention summary')
        csv=page.request.get(urljoin(base,'/assets/retiarius.csv'))
        assert csv.ok and len(csv.text().splitlines())==151
        for view in page.locator('.dreams [data-alt]').all():
            view.click()
            page.locator('.dreams img').evaluate('img=>img.decode()')
            assert page.locator('.dreams img').get_attribute('alt')==view.get_attribute('data-alt')
        visit(archive)
        page.click('[data-filter="earlier"]')
        assert page.locator('.record:visible').count()==16
        page.fill('input[type="search"]','altigen')
        assert page.locator('.record:visible').count()==1
        page.click('[data-filter="all"]')
        page.fill('input[type="search"]','odyssNET')
        assert page.locator('.record:visible').count()>=1
        page.fill('input[type="search"]','zzz-no-match')
        assert page.is_visible('#empty')
        page.fill('input[type="search"]','')
        page.click('[data-filter="design"]')
        assert page.locator('.record:visible').count()==6
        studio = archive + ('freelance/' if home=='/' else 'bagimsiz-isler/')
        page.locator('.record:visible h2 a[href$="#ship"]').click()
        assert page.url.endswith(studio+'#ship')
        assert page.locator('.lang a').get_attribute('href').endswith('#ship')
        assert page.locator('[data-gallery]').count()==3
        for figure in page.locator('[data-gallery]').all():
            for button in figure.locator('[data-alt]').all():
                button.click()
                assert button.get_attribute('aria-current')=='true'
                assert figure.locator('[aria-current]').count()==1
                assert figure.locator('img').get_attribute('alt')==button.get_attribute('data-alt')
                assert figure.locator('.full-view').get_attribute('href').endswith(button.get_attribute('href'))
                figure.locator('img').evaluate('img=>img.decode()')
        toggle=page.locator('.shelf input')
        sold=page.locator('.sold img')
        assert float(sold.evaluate('el=>getComputedStyle(el).opacity'))<0.5
        toggle.focus()
        page.keyboard.press('Space')
        assert sold.evaluate('el=>getComputedStyle(el).opacity')=='1'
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
        assert page.locator('.history article').count()==13
        visit('/cv/' if home=='/' else '/tr/ozgecmis/')
        assert 'Kentin Hikayeleri' in page.locator('.resume article').first.inner_text()
        assert all(name in page.locator('.resume').inner_text() for name in ('OmniRoute','KÖZ','YouTube'))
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
        assert page.locator('a[href="https://theomgdev.itch.io/sancak"]').is_visible()
        page.focus('input[type=range]')
        page.keyboard.press('ArrowRight')
        assert '49%' in page.get_attribute('.sk-split','style')
    browser.close()
assert not errors,errors
print(len(pages)+1,'pages, 5 widths,',len(links),'local links, interactions passed')
