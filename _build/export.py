"""Print the web CV and render social previews using local assets and Chrome.
Run after node _build/build.mjs. Requires Python with playwright and Chrome.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import mimetypes
import sys

ROOT = Path(__file__).resolve().parent.parent
ORIGIN = 'https://theomgdev.github.io'

def local(route):
    path = (ROOT / urlparse(route.request.url).path.lstrip('/')).resolve()
    if not path.is_relative_to(ROOT):
        return route.abort()
    if path.is_dir():
        path /= 'index.html'
    route.fulfill(path=path, content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page(viewport={'width': 1200,'height': 630}, reduced_motion='reduce')
    page.route(ORIGIN+'/**',local)
    for lang, cv, home in [('en','/cv/','/'),('tr','/tr/ozgecmis/','/tr/')]:
        page.emulate_media(media='screen')
        page.goto(ORIGIN+('/demos/' if lang=='en' else '/tr/demolar/'))
        page.add_style_tag(content="""
          .mast,body:before,.demo-nav,.demo-head>div+div,.demo-end,
          .demo-grid article>:not(.screen),.demo-grid article:not(#sancak,#Charlie7,#Trade-Evo-Lab){display:none}
          .demo-index{width:100%;padding:0;display:grid;grid-template-columns:455px 1fr;align-items:center}
          .demo-head{margin:0;padding-left:55px}
          .demo-head h1{font-size:94px;max-width:7ch;letter-spacing:-.07em;line-height:.97;margin-top:20px}
          .demo-head h1:after{content:"theomgdev.github.io";display:block;font:500 21px var(--mono);letter-spacing:0;margin-top:58px}
          .demos .demo-head .kicker{display:block;font-size:17px;letter-spacing:.025em}
          .demo-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:0 46px 0 0;align-content:center;height:630px}
          .demo-grid article[id][data-topic]{grid-column:span 1}
          .demo-grid #sancak{grid-column:span 2;order:-1}
        """)
        page.evaluate('document.fonts.ready')
        page.locator('.screen:visible img').evaluate_all('imgs=>Promise.all(imgs.map(i=>i.decode()))')
        page.screenshot(path=ROOT/f'assets/og-demos-{lang}.png')
        if '--demos-only' in sys.argv:
            continue
        page.emulate_media(media='print')
        page.goto(ORIGIN+cv)
        page.evaluate('document.fonts.ready')
        page.pdf(path=ROOT/f'assets/cahit-karahan-{lang}.pdf',print_background=True,
                 prefer_css_page_size=True, tagged=True)
        page.emulate_media(media='screen')
        for key, slug in [('charlie','charlie7'), ('keyapp','the-key'), ('bars','dollarbars')]:
            page.goto(ORIGIN+('/projects/' if lang=='en' else '/tr/projeler/')+slug+'/')
            page.add_style_tag(content="""
              .mast,body:before,.project-study>a,.project-study p,.project-study .ctas,
              .project-study figcaption,.project-study .section,.bar-switch{display:none!important}
              .project-study{padding:0;width:1080px}
              .project-study-hero{height:630px;margin:0}
              .project-study-hero h1{font-size:88px}
              .project-study-hero h2{font-size:36px;text-wrap:balance}
              .project-study-hero>div:after{display:block;content:"Cahit Karahan   /   theomgdev.github.io";font:500 18px var(--mono);margin-top:52px}
            """)
            page.evaluate('document.fonts.ready')
            page.screenshot(path=ROOT/f'assets/og-{key}-{lang}.png')
        page.goto(ORIGIN+('/research/' if lang=='en' else '/tr/arastirma/'))
        page.add_style_tag(content="""
          .mast,.rs-intro .links,body:before,.rs>section{display:none}
          .rs-intro{height:630px;padding:0}
          .rs-intro h1{font-size:74px}
          .rs-intro .lead{font-size:22px}
          .rs-intro .kicker{font-size:19px}
        """)
        page.evaluate('document.fonts.ready')
        page.screenshot(path=ROOT/f'assets/og-research-{lang}.png')
        page.goto(ORIGIN+('/teams/' if lang=='en' else '/tr/ekiple-calisma/'))
        page.add_style_tag(content="""
          .mast,.team-intro .links,.team-intro p,.walls figcaption,.team-page section,body:before{display:none}
          .team-intro{height:630px;padding:0}
          .team-intro h1{font-size:84px}
          .team-intro>div:after{display:block;content:"theomgdev.github.io";font:500 20px var(--mono);margin-top:40px}
        """)
        page.evaluate('document.fonts.ready')
        page.screenshot(path=ROOT/f'assets/og-teams-{lang}.png')
        page.goto(ORIGIN+home)
        page.add_style_tag(content="""
          .mast,.hero-actions,.intro>.socials,.zoom,.status,.intro p,body:before{display:none}
          .hero{width:1100px;padding:0;height:630px}
          .hero h1{font-size:118px}
          .hero h2{font-size:28px;max-width:24ch;text-wrap:balance}
          .intro:after{display:block;content:"theomgdev.github.io";font:500 20px var(--mono);margin-top:40px}
        """)
        page.evaluate('document.fonts.ready')
        page.screenshot(path=ROOT/f'assets/og-{lang}.png')
        page.goto(ORIGIN+('/lab/' if lang=='en' else '/tr/laboratuvar/'))
        page.add_style_tag(content="""
          .mast,body:before,.notes>*,.notes #retiarius .note-line,.retention details,.retention p{display:none}
          .notes #retiarius{display:block;border:0;padding:0}
          .notes{padding:0;width:100%}
          .retention{height:630px;margin:0;border-radius:0;padding:56px 68px}
          .retention:before{content:"Cahit Karahan   /   Retiarius   ·   MNIST";display:block;font:500 22px var(--mono);color:#ffac83;margin-bottom:48px}
          .lab-switch h2{max-width:28ch;font-size:44px}
          .bars h3{font-size:24px}
          .bars>div,.bars strong{font-size:20px}
        """)
        page.evaluate('document.fonts.ready')
        page.screenshot(path=ROOT/f'assets/og-lab-{lang}.png')
        for key, path in [('journey','/story/' if lang=='en' else '/tr/hikayem/'),
                          ('studio','/projects/freelance/' if lang=='en' else '/tr/projeler/bagimsiz-isler/'),
                          ('city',home+('projects/' if lang=='en' else 'projeler/')+'kentin-hikayeleri/')]:
            page.goto(ORIGIN+path)
            page.add_style_tag(content="""
              .mast,.history-head .links,.history-head .textlink,.lead,body:before{display:none}
              .section:has(.history-head){padding:0;width:1090px}
              .history-head{height:630px;padding:0}
              .history-head .kicker{font-size:18px}
              .history-head h1{font-size:88px}
              .history-head>div:after{display:block;content:"Cahit Karahan  /  theomgdev";font:500 19px var(--mono);margin-top:40px}
              .journey .history-head .kicker{display:none}
            """)
            page.evaluate('document.fonts.ready')
            page.screenshot(path=ROOT/f'assets/og-{key}-{lang}.png')
    browser.close()
