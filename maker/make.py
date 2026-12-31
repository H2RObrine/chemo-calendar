#!/usr/bin/env python3
"""일정 형식(plan.json) 하나로 두 쪽 PDF와 환자 휴대폰 화면을 만든다.

  python3 make.py plan.json 결과폴더 [--link https://주소/view.html]
  python3 make.py plan.json 결과폴더 --short 저장소/s https://주소/s/ 링크.txt

--short는 일정을 잠근 파일을 저장소/s에 두고, 여는 열쇠가 든 짧은 링크를 링크.txt에 적는다.
링크.txt는 저장소 밖에 둔다. 이미 있으면 그 열쇠를 다시 써서 같은 링크의 내용만 바꾼다. cryptography가 필요하다.

값이 빠지거나 어긋나면 무엇이 문제인지 말하고 아무것도 만들지 않는다.
필요한 것: Python의 playwright와 크롬(chromium).
"""
import base64, hashlib, json, os, secrets, shutil, string, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
# 글꼴은 이 폴더에 있는 것을 쓴다. 인터넷이 막힌 곳에서도 PDF 모양이 같다
FONT = '<style>' + ''.join(
    f'@font-face{{font-family:"IBM Plex Sans KR";font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((HERE / "fonts" / f"IBMPlexSansKR-{n}.woff2").read_bytes()).decode()})}}'
    for w, n in ((400, 'Regular'), (600, 'SemiBold'), (700, 'Bold'))) + '</style>'
LIMIT = 1054  # A4에서 위아래 여백을 뺀 높이(px)

def lock(text, folder, page, memo):
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    folder, memo = Path(folder).resolve(), Path(memo).resolve()
    if any((d / '.git').exists() for d in memo.parents):
        raise SystemExit('링크 파일은 저장소 밖에 두어야 합니다.')
    k = memo.read_text().strip().split('#')[-1] if memo.exists() else ''.join(secrets.choice(string.ascii_letters + string.digits) for _ in range(22))
    if len(k) != 22 or not k.isalnum():
        raise SystemExit('링크 파일에 열쇠가 없습니다.')
    h, iv = lambda t: hashlib.sha256((k + t).encode()).digest(), os.urandom(12)
    folder.mkdir(parents=True, exist_ok=True)
    (folder / h(':name')[:8].hex()).write_bytes(iv + AESGCM(h(':key')).encrypt(iv, text.encode(), None))
    memo.write_text(f'{page}#{k}\n')
    print(f'짧은 링크를 {memo}에 적었습니다.')

def main():
    short = None
    if '--short' in sys.argv:
        i = sys.argv.index('--short')
        short, sys.argv[i:i + 4] = sys.argv[i + 1:i + 4], []
    a = [x for x in sys.argv[1:] if x != '--link']
    link = a.pop() if '--link' in sys.argv else None
    plan, out = json.loads(Path(a[0]).read_text('utf-8')), Path(a[1])
    js, css = (HERE / 'render.js').read_text('utf-8'), (HERE / 'render.css').read_text('utf-8')
    with sync_playwright() as p:
        exe = next(filter(None, map(shutil.which, ('google-chrome', 'chromium', 'chromium-browser'))), None)
        b = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
        g = b.new_page(viewport={'width': 718, 'height': 1000})
        g.set_content(f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8">{FONT}<style>{css}</style></head><body><div id="sheet"></div></body></html>')
        g.add_script_tag(content=js + ';window.PLAN=PLAN')
        bad = g.evaluate('p=>PLAN.check(p)', plan)
        if bad:
            print('만들지 않았습니다. 먼저 고칠 것:', *('- ' + x for x in bad), sep='\n')
            return 1
        g.evaluate('p=>{document.title=p.title;document.getElementById("sheet").innerHTML=PLAN.sheet(p)}', plan)
        g.emulate_media(media='print')
        g.evaluate('document.fonts.ready')
        if not g.evaluate('[...document.fonts].some(f=>f.status==="loaded")'):
            print('글꼴(fonts 폴더)을 읽지 못해 모양이 다를 수 있습니다.')
        # 약이 많아 한 쪽을 넘으면 그 쪽만 조금씩 줄인다. 80%로도 안 되면 멈춘다
        fit = g.evaluate('''m=>[...document.querySelectorAll('#sheet>div')].map(d=>{let z=1;while(d.getBoundingClientRect().height>m&&z>.8){z-=.02;d.style.zoom=z}return d.getBoundingClientRect().height>m?0:z})''', LIMIT)
        if 0 in fit:
            print(f'만들지 않았습니다. {fit.index(0) + 1}쪽 내용이 A4 한 쪽을 넘습니다.')
            return 1
        out.mkdir(parents=True, exist_ok=True)
        stem = plan['title'].replace(' ', '_').replace('/', '-')
        g.pdf(path=str(out / f'{stem}_A4.pdf'), prefer_css_page_size=True)
        # 환자 화면: 출처와 검토 사항을 뺀 값만 담은 파일 하나
        data = json.dumps(g.evaluate('p=>PLAN.forPatient(p)', plan), ensure_ascii=False).replace('<', '\\u003c')
        h = (HERE / 'view.html').read_text('utf-8')
        for old, new in (('<link rel="stylesheet" href="render.css">', f'<style>{css}</style>'),
                         ('<script src="render.js"></script>', f'<script>{js}</script>'),
                         ('const DATA=null;', f'const DATA={data};')):
            assert h.count(old) == 1, old
            h = h.replace(old, new)
        (out / f'{stem}_휴대폰.html').write_text(h, 'utf-8')
        print('만들었습니다:', *(str(out / f'{stem}{x}') for x in ('_A4.pdf', '_휴대폰.html')), sep='\n')
        note = g.evaluate('p=>PLAN.notes(p)', plan)
        if note:
            print('사람이 확인할 점 (2쪽에도 적혀 있는지 봅니다):', *('- ' + x for x in note), sep='\n')
        if any(z < 1 for z in fit):
            print('줄인 비율:', [round(z, 2) for z in fit])
        if link:
            print(link + '#' + g.evaluate('p=>PLAN.encode(p)', plan))
        if short:
            lock(g.evaluate('p=>PLAN.encode(p)', plan), *short)
        b.close()
    return 0

if __name__ == '__main__':
    sys.exit(main())
