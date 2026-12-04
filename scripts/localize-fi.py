"""Author-time Finnish localization. No browser/runtime translation service.

Usage: python scripts/localize-fi.py inventory|render
Requires BeautifulSoup (beautifulsoup4), used by existing Python site tooling.
Messages are explicit, reviewed source/target pairs; missing translations fail.
"""
import copy
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit

from bs4 import BeautifulSoup, Comment, Doctype, NavigableString, Tag

ROOT = Path(__file__).resolve().parent.parent
AREA = ROOT / 'partials' / 'fi'
PAGES = json.loads((ROOT / 'partials/page-map.json').read_text(encoding='utf-8'))
SOURCES = json.loads((AREA / 'source-pages.json').read_text(encoding='utf-8'))
for page in PAGES:
    page['fiFile'] = page['files']['fi']
    if page['fiMode'] != 'generated': page['sourceCandidate'] = SOURCES[page['pageId']]
CATALOG = AREA / 'messages.json'
BLOCKS = {'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'td', 'th', 'button', 'label', 'figcaption', 'summary', 'a', 'span', 'strong', 'em', 'small', 'b', 'div'}
CONTAINERS = {'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'td', 'th', 'button', 'label', 'figcaption', 'summary', 'div', 'section', 'article', 'ul', 'ol', 'table', 'nav', 'form', 'header', 'footer', 'aside'}
TEXT_ATTRS = {'alt', 'title', 'aria-label', 'aria-description', 'placeholder'}
LOCKED_KEYS = {'key', 'slug', 'allSlugs', 'icon', 'heroImage', 'extraStyles', 'bodyClass', 'templateVariant', 'href', 'src', 'menuParentSlug', 'parentSlug', 'datePublished', 'dateModified', 'id', 'className'}
SCHEMA_TEXT = {'name', 'description', 'text', 'headline', 'alternateName'}
JS_ASCII_COPY = {'Saatmine...', 'Aitah! Paring on saadetud.', 'Paringut ei onnestunud saata. Proovige uuesti.'}
pending = []
by_source = {}
used = set()

def norm(value):
    return re.sub(r'\s+', ' ', str(value)).strip()

def human(value):
    value = norm(value)
    if not value or not re.search(r'[A-Za-zÀ-žА-Яа-яЁё]', value):
        return False
    if re.match(r'^(https?://|#|tel:|mailto:)', value) or re.match(r'^/(?!//)[^\s]+$', value) or re.match(r'^[^\s@]+@[^\s@]+$', value):
        return False
    if value in {'Mr.Car', 'ANET EESTI OÜ', 'Anet Eesti OÜ', 'Tallinn', 'Kopli 82a', 'Kopli 82a, 10412 Tallinn', 'Kopli 82a, Tallinn', 'Eesti keel', 'Русский', 'English', 'Suomi', 'Google', 'BMW', 'Audi', 'Volkswagen', 'Mercedes-Benz', 'Volvo', 'Škoda', 'Skoda', 'Ford', 'Toyota', 'Peugeot', 'Renault', 'Opel', 'Nissan', 'Honda', 'Kia', 'Hyundai', 'DSG', 'ZF', 'DPF', 'VIN', 'ABS', 'ESP', 'EGR', 'Webasto', 'Check Engine', 'Breadcrumb', 'Facebook', 'Instagram'}:
        return False
    return True

def message(source, context):
    source = norm(source)
    if not human(source):
        return source
    entry = by_source.get(source)
    if entry is None and MODE == 'render' and any(e.get('target') == source for e in pending):
        return source
    if entry is None:
        entry = {'id': f'fi{len(pending)+1:04d}', 'source': source, 'target': None, 'contexts': [context]}
        pending.append(entry)
        by_source[source] = entry
    elif context not in entry['contexts']:
        entry['contexts'].append(context)
    used.add(entry['id'])
    if MODE == 'render' and entry.get('target') is None:
        raise ValueError(f'Missing Finnish translation {entry["id"]}: {source[:160]}')
    return entry.get('target') if entry.get('target') is not None else source

def shared(node):
    for parent in [node, *node.parents]:
        if not isinstance(parent, Tag):
            continue
        if parent.name in {'header', 'footer'} or 'mobile-menu' in parent.get('class', []):
            return True
    return False

def translate_html(soup, context):
    # Whole semantic blocks retain their inline links/emphasis and Finnish order.
    candidates = []
    for el in soup.find_all(BLOCKS):
        if shared(el) or el.find_parent(['script', 'style', 'head']):
            continue
        if el.name == 'div' and any(isinstance(c, Tag) for c in el.children):
            continue
        if any(c.name in CONTAINERS for c in el.find_all(True)):
            continue
        if any(p in candidates for p in el.parents):
            continue
        if human(el.get_text(' ', strip=True)):
            candidates.append(el)
    for el in candidates:
        source = norm(el.decode_contents())
        target = message(source, context + ':html')
        if MODE == 'render':
            el.clear()
            fragment = BeautifulSoup(target, 'html.parser')
            for child in list(fragment.contents):
                el.append(child.extract())
    for node in list(soup.find_all(string=True)):
        if isinstance(node, (Comment, Doctype)) or shared(node.parent) or node.find_parent(['script', 'style']):
            continue
        if any(p in candidates for p in node.parents):
            continue
        if human(node):
            result = message(str(node), context + ':text')
            if MODE == 'render':
                node.replace_with(NavigableString(result))
    for el in soup.find_all(True):
        if shared(el):
            continue
        for attr in TEXT_ATTRS:
            if el.has_attr(attr) and human(el[attr]):
                result = message(el[attr], context + ':' + attr)
                if MODE == 'render':
                    el[attr] = result
        if el.name == 'meta' and (el.get('name') in {'description', 'keywords', 'twitter:title', 'twitter:description', 'twitter:image:alt'} or el.get('property') in {'og:title', 'og:description', 'og:image:alt'}):
            result = message(el.get('content', ''), context + ':meta')
            if MODE == 'render':
                el['content'] = result
    for script in soup.find_all('script'):
        if script.get('type') == 'application/ld+json':
            obj = json.loads(script.string or script.get_text())
            def walk(value, key=''):
                if isinstance(value, dict): return {k: walk(v, k) for k, v in value.items()}
                if isinstance(value, list): return [walk(v, key) for v in value]
                if isinstance(value, str) and key in SCHEMA_TEXT: return message(value, context + ':schema')
                return value
            obj = walk(obj)
            if MODE == 'render':
                script.string = '\n' + json.dumps(obj, ensure_ascii=False, indent=2) + '\n'
        elif not script.get('src'):
            original = script.string or script.get_text()
            def js_copy(match):
                quote, content = match.group(1), match.group(2)
                if (not re.search(r'[А-Яа-яЁёÕõÄäÖöÜü]', content) and content not in JS_ASCII_COPY) or '\n' in content or len(content) > 1600:
                    return match.group(0)
                translated = message(content, context + ':javascript')
                if MODE != 'render': return match.group(0)
                return quote + translated.replace('\\', '\\\\').replace(quote, '\\'+quote) + quote
            result = re.sub(r'''(["'])([^"'\n]*?)\1''', js_copy, original)
            if MODE == 'render':
                result = result.replace('lang=ru', 'lang=fi').replace('lang=et', 'lang=fi')
                result = re.sub(r'''(lang\s*:\s*["'])(?:ru|et)(["'])''', r'\1fi\2', result)
                script.string = result

def map_url(value):
    raw = str(value)
    parts = urlsplit(raw)
    if parts.scheme and parts.netloc not in {'www.mrcar.ee', 'mrcar.ee'}:
        return raw
    if not raw.startswith('/') and not parts.netloc:
        return raw
    p = parts.path.removesuffix('.html').rstrip('/') or '/'
    if p in {'/ru/index', '/en/index', '/index'}:
        p = {'/ru/index': '/ru', '/en/index': '/en', '/index': '/'}[p]
    for page in PAGES:
        if p in page['paths'].values():
            mapped = page['paths']['fi']
            suffix = ('?' + parts.query if parts.query else '') + ('#' + parts.fragment if parts.fragment else '')
            return ('https://www.mrcar.ee' if parts.netloc else '') + mapped + suffix
    return raw

def render_static(page):
    source = (ROOT / page['sourceCandidate']['file']).read_text(encoding='utf-8')
    soup = BeautifulSoup(source, 'html.parser')
    translate_html(soup, page['pageId'])
    if MODE != 'render': return
    soup.html['lang'] = 'fi'
    for a in soup.find_all('a', href=True):
        a['href'] = map_url(a['href'])
    for field in soup.select('input[name="lang"]'): field['value'] = 'fi'
    for field in soup.select('[name="carNumber"]'): field['placeholder'] = 'ABC-123'
    for field in soup.select('[name="phone"]'): field['placeholder'] = '+358 ... / +372 ...'
    for field in soup.select('input[type="email"]'): field['placeholder'] = 'nimi@esimerkki.fi'
    for score in soup.select('.gb-rating-summary__score, .services__rating-value'):
        if score.string and re.fullmatch(r'\d\.\d', score.string.strip()): score.string = score.string.replace('.', ',')
    if page['pageId'] == 'gallery':
        for link in soup.select('.skip-link'): link['href'] = '#gallery-main'
    for frame in soup.select('iframe[src*="google.com/maps"]'):
        frame['src'] = re.sub(r'!1s(?:et|ru|en)!2s\w+', '!1sfi!2see', frame['src'])
        if 'hl=' not in frame['src']: frame['src'] += '&hl=fi'
    # Reviews are translated quotations; keep the original author attribution.
    review_language = 'virosta' if page['sourceCandidate']['language'] == 'et' else 'venäjästä'
    for review in soup.select('.review-card__text, .gb-review-card__text, .wb-testimonial__text'):
        note = soup.new_tag('small', attrs={'class': 'review-translation'})
        note.string = 'Käännetty ' + review_language
        review.insert_after(note)
    if page['pageId'] == 'manual_transmission':
        stat = soup.select_one('.gb-hero-stat:last-child .gb-hero-stat__label')
        if stat: stat.string = 'Yksityisasiakkaan takuun kilometriraja*'
        stats = soup.select_one('.gb-hero-stats')
        if stats:
            note = soup.new_tag('p', attrs={'class':'gb-hero-note'})
            note.string = '* Yksityisasiakkaan takuu on 12 kuukautta tai 20 000 km ja yritysasiakkaan 6 kuukautta tai 10 000 km sen mukaan, kumpi täyttyy ensin. Tarkemmat rajaukset yleisissä ehdoissa.'
            link = soup.new_tag('a', href='/fi/ehdot'); link.string = ' Lue yleiset ehdot.'
            note.append(link); stats.insert_after(note)
    url = 'https://www.mrcar.ee' + page['paths']['fi']
    for link in soup.find_all('link', rel='canonical'): link['href'] = url
    for meta in soup.select('meta[property="og:url"]'): meta['content'] = url
    for meta in soup.select('meta[property="og:locale"]'): meta['content'] = 'fi_FI'
    for script in soup.find_all('script', type='application/ld+json'):
        obj = json.loads(script.string)
        def schema_urls(v):
            if isinstance(v, dict):
                out = {k: schema_urls(x) for k,x in v.items()}
                types = v.get('@type', [])
                types = [types] if isinstance(types, str) else types
                if any(t in {'WebPage', 'Article', 'FAQPage'} for t in types): out['inLanguage'] = 'fi'
                if any(t in {'AutoRepair', 'Organization'} for t in types):
                    if 'url' in out: out['url'] = 'https://www.mrcar.ee/'
                return out
            if isinstance(v, list): return [schema_urls(x) for x in v]
            if isinstance(v, str): return map_url(v)
            return v
        script.string = '\n' + json.dumps(schema_urls(obj), ensure_ascii=False, indent=2) + '\n'
    for node in soup.find_all(string=lambda v:isinstance(v,Comment)):
        if re.search(r'[А-Яа-яЁё]', str(node)): node.extract()
    for script in soup.select('script:not([src]):not([type])'):
        code = re.sub(r'// Scroll reveal for [^\n]*content blocks\.', '// Reveal service content blocks.', script.string or '')
        if page['pageId'] == 'home' and 'const reviewsHtml = data.reviews' in code:
            template = (AREA/'google-reviews.template.js').read_text(encoding='utf-8')
            code, count = re.subn(r'const reviewsHtml = data\.reviews[\s\S]*?(?=reviewsGrid\.innerHTML = reviewsHtml;)', lambda m: template+'\n', code)
            if count != 1: raise ValueError('Homepage review rendering changed; review FI adaptation')
            code = code.replace('rating.toFixed(1)', "rating.toLocaleString('fi-FI', {minimumFractionDigits: 1, maximumFractionDigits: 1})")
        if page['pageId'] == 'gallery':
            code = code.replace("accordionTrigger.addEventListener('click'", "accordionTrigger?.addEventListener('click'")
        if page['pageId'] == 'manual_transmission':
            # The source contains a countTo hook, but no .timer elements. Keep
            # the static facts/reveal and remove the unused jQuery dependency.
            code = re.sub(r'\s*// Initialize countTo when stats block becomes visible[\s\S]*?(?=\s*io\.unobserve)', '', code)
        script.string = code
    if page['pageId'] == 'manual_transmission':
        for script in soup.select('script[src]'):
            if re.search(r'(?:jquery|jquery-countto)', script['src']): script.decompose()
    target = ROOT / page['fiFile']
    target.parent.mkdir(parents=True, exist_ok=True)
    html = str(soup).replace('ru_RU','fi_FI').replace('ru_EE','fi_FI')
    html = '\n'.join(line.rstrip() for line in html.splitlines()) + '\n'
    target.write_text(html, encoding='utf-8', newline='\n')

def data_walk(value, context, key=''):
    if key in LOCKED_KEYS: return value
    if isinstance(value, dict): return {k: data_walk(v, context+'.'+k, k) for k,v in value.items()}
    if isinstance(value, list): return [data_walk(v, context+f'[{i}]', key) for i,v in enumerate(value)]
    if isinstance(value, str): return message(value, context)
    return value

MODE = sys.argv[1] if len(sys.argv)>1 else 'inventory'
if MODE not in {'inventory', 'render'}: raise ValueError('Use inventory or render')
AREA.mkdir(parents=True, exist_ok=True)
if CATALOG.exists():
    pending = json.loads(CATALOG.read_text(encoding='utf-8'))
    by_source = {e['source']:e for e in pending}
source_services = json.loads((AREA / 'source-services.json').read_text(encoding='utf-8'))
translated = data_walk(source_services, 'services')
for page in PAGES:
    if page['fiMode'] != 'generated': render_static(page)
if MODE == 'render':
    for service_index, service in enumerate(translated):
        page = next(p for p in PAGES if p['paths'].get('ru') == '/ru/services/'+service['slug'])
        old_slugs = copy.deepcopy(service['allSlugs'])
        service['slug'] = page['paths']['fi'].rsplit('/',1)[1]
        service['allSlugs']['fi'] = service['slug']
        service['standalone'] = page['fiMode'] == 'standalone'
        def links(v, key=''):
            if isinstance(v, dict): return {k:links(x,k) for k,x in v.items()}
            if isinstance(v,list): return [links(x,key) for x in v]
            if isinstance(v,str):
                if key in {'menuParentSlug','parentSlug','slug'}:
                    match = next((p for p in PAGES if p['paths'].get('ru') == '/ru/services/'+v),None)
                    return match['paths']['fi'].rsplit('/',1)[1] if match else v
                if '<a ' in v:
                    return re.sub(r'''(href=["'])([^"']+)(["'])''', lambda m:m[1]+map_url(m[2])+m[3],v)
                return map_url(v)
            return v
        # Preserve equivalent slugs, remap only FI internal links/parent references.
        service = links(service)
        service['allSlugs'] = {**old_slugs, 'fi': page['paths']['fi'].rsplit('/',1)[1]}
        if service['standalone']:
            # Canonical standalone copy wins over historical abbreviated stubs.
            document = BeautifulSoup((ROOT/page['fiFile']).read_text(encoding='utf-8'), 'html.parser')
            description = document.find('meta', attrs={'name':'description'})
            service['heroTitle'] = document.h1.get_text(' ',strip=True)
            service['heroLead'] = description['content'] if description else service['heroLead']
            service['listingDescription'] = service['heroLead']
            service['seo'] = {'title':document.title.get_text(), 'description':service['heroLead']}
            service = {k:v for k,v in service.items() if k in {'key','slug','allSlugs','category','navTitle','icon','standalone','menuChildren','menuParentSlug','heroTitle','heroLead','listingTitle','listingDescription','heroImage','symptoms','servicesList','seo'}}
        translated[service_index] = service
    target = ROOT / 'fi/palvelut/services-data.js'
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_text('// Finnish service content. Author-time translation; no runtime translator.\nconst SERVICES = '+json.dumps(translated,ensure_ascii=False,indent=2)+';\n',encoding='utf-8',newline='\n')
else:
    CATALOG.write_text(json.dumps(pending, ensure_ascii=False, indent=2)+'\n', encoding='utf-8', newline='\n')
print(json.dumps({'mode':MODE,'messages':len(pending),'used':len(used),'translated':sum(e.get('target') is not None for e in pending),'missing':sum(e.get('target') is None for e in pending)},ensure_ascii=False))
