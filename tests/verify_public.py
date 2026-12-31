# -*- coding: utf-8 -*-
"""Vérifications agrégées du paquet public en lecture seule.

Aucun titre, nom, identifiant, slug, texte ou URL personnelle n'est écrit dans
le rapport. Le script ne déploie rien et n'exécute aucun JavaScript legacy.
"""
from __future__ import annotations

import argparse
import json
import os
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
# 636 canonical book pages + 6 alias pages keep the book-route count at 642.
# Two pagination routes disappear with the six merged catalog entries.
EXPECTED_HTML = 1446
EXPECTED_PAGINATION_PAGES = 137
EXPECTED = {"books": 636, "authors": 396, "reviews": 228, "lists": 0}
EXPECTED_COVERS = 635
EXPECTED_SOCIAL_PNGS = 1292
EXPECTED_ALIASES = 6
EXPECTED_WARNINGS = 0
EXPECTED_PRODUCTION_BLOCKERS = 7
REQUIRED_ROUTES = [
    'index.html', 'bibliotheque/index.html', 'decouverte/index.html',
    'defis/index.html', 'statistiques/index.html', 'mapmonde/index.html',
    'recherche/index.html', 'contact/index.html', 'faq/index.html',
    'pepites/index.html',
]
MAX_FILE_BYTES = 10 * 1024 * 1024
FORBIDDEN_HTML = [
    '/prive', '#modifier', 'data-book-form', 'data-library-entry-form',
    'data-goal-form', 'data-challenge-form', 'data-bingo-form',
    'data-owner-panel', 'data-owner-setup-form', 'data-owner-unlock-form',
    'data-recommendation-action', 'data-continue-action="abandon"',
    'data-action="add-book"', 'data-action="quick-read"',
    'data-action="reset-local"', 'data-action="export-local"',
    'cahierlecture.evolvingLibrary.v1', 'cahierlecture.ownerLock',
    'cahierlecture.ownerSession', 'cahierlecture:personal-data',
    'personalNote', 'ownerLock', 'passphrase',
]
FORBIDDEN_JS = [
    '/prive', '#modifier',
    'cahierlecture.evolvingLibrary.v1', 'cahierlecture.owner',
    'cahierlecture:personal-data', 'localStorage', 'sessionStorage',
    'saveStoredLibraryOverrides', 'updateStoredReadingEntry',
    'setStoredBookStatus', 'saveDiscoverPreferences', 'indexedDB',
    'firebase', 'firestore', 'identitytoolkit', 'googleapis',
]
FORBIDDEN_ANY = ['/home/marine', 'transition/candidate-full', 'firebase', 'firestore', 'identitytoolkit']


def collection_counts() -> dict[str, int]:
    counts = {}
    for name in EXPECTED:
        directory = ROOT / 'src' / 'content' / name
        counts[name] = len(list(directory.glob('*.md'))) if directory.exists() else 0
    return counts


def content_flags() -> dict[str, int]:
    flags = {'demo': 0, 'draftReviews': 0, 'draftLists': 0, 'validationRequired': 0}
    for name in (*EXPECTED, 'pages'):
        directory = ROOT / 'src' / 'content' / name
        if not directory.exists():
            continue
        for path in directory.glob('*.md'):
            text = path.read_text(encoding='utf-8')
            if not text.startswith('---'):
                continue
            data = yaml.safe_load(text.split('---', 2)[1]) or {}
            flags['demo'] += bool(data.get('demo'))
            if name == 'reviews':
                flags['draftReviews'] += bool(data.get('draft'))
            if name == 'lists':
                flags['draftLists'] += bool(data.get('draft'))
            if name == 'pages':
                flags['validationRequired'] += data.get('validation') == 'requise'
    return flags


def book_alias_maps() -> tuple[dict[str, str], dict[str, str], int]:
    """Return alias/merged-ID targets and a count of structural conflicts.

    Only aggregate counts leave this function in the verification report.
    """
    aliases: dict[str, str] = {}
    merged_ids: dict[str, str] = {}
    conflicts = 0
    canonical_slugs: set[str] = set()
    rows = []
    for path in (ROOT / 'src' / 'content' / 'books').glob('*.md'):
        text = path.read_text(encoding='utf-8')
        if not text.startswith('---'):
            continue
        data = yaml.safe_load(text.split('---', 2)[1]) or {}
        slug = data.get('slug')
        if isinstance(slug, str):
            canonical_slugs.add(slug)
            rows.append((slug, data))
    for slug, data in rows:
        for alias in data.get('aliases') or []:
            if not isinstance(alias, str) or alias in canonical_slugs or alias in aliases:
                conflicts += 1
                continue
            aliases[alias] = slug
        for merged_id in data.get('mergedIds') or []:
            if not isinstance(merged_id, str) or merged_id in merged_ids:
                conflicts += 1
                continue
            merged_ids[merged_id] = slug
    for target in (*aliases.values(), *merged_ids.values()):
        if target not in canonical_slugs:
            conflicts += 1
    return aliases, merged_ids, conflicts


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument('--dist', default=str(ROOT / 'dist'))
    parser.add_argument('--report', default=str(ROOT / 'reports' / 'public-verification.json'))
    parser.add_argument('--deploy', action='store_true')
    args = parser.parse_args()
    dist = Path(args.dist)
    checks = []

    def check(name: str, ok: bool, **details) -> None:
        checks.append({'name': name, 'ok': bool(ok), **details})

    counts = collection_counts()
    flags = content_flags()
    aliases, merged_ids, alias_conflicts = book_alias_maps()
    check('catalogue validé complet et listes exclues', counts == EXPECTED, counts=counts)
    check('six alias et six identifiants fusionnés sans conflit', len(aliases) == EXPECTED_ALIASES and len(merged_ids) == EXPECTED_ALIASES and alias_conflicts == 0, aliases=len(aliases), mergedIds=len(merged_ids), conflicts=alias_conflicts)
    check('aucun contenu démo ou avis brouillon', flags['demo'] == 0 and flags['draftReviews'] == 0 and flags['draftLists'] == 0, flags=flags)
    check('quatre validations éditoriales humaines conservées', flags['validationRequired'] == 4, validationRequired=flags['validationRequired'])

    files = [path for path in dist.rglob('*') if path.is_file()] if dist.exists() else []
    html_files = [path for path in files if path.suffix == '.html']
    js_files = [path for path in files if path.suffix == '.js']
    check('build statique présent avec le nombre de pages attendu', len(html_files) == EXPECTED_HTML, htmlFiles=len(html_files), expected=EXPECTED_HTML)
    missing_routes = [route for route in REQUIRED_ROUTES if not (dist / route).is_file()]
    check('toutes les routes publiques principales sont présentes', not missing_routes, missingCount=len(missing_routes))

    alias_html_failures = 0
    alias_social_failures = 0
    for alias, target in aliases.items():
        alias_page = dist / 'livres' / alias / 'index.html'
        canonical_page = dist / 'livres' / target / 'index.html'
        if not alias_page.is_file() or not canonical_page.is_file():
            alias_html_failures += 1
        else:
            html = alias_page.read_text(encoding='utf-8', errors='replace')
            if f'content="0;url=/livres/{target}"' not in html:
                alias_html_failures += 1
        for kind in ('square', 'story'):
            if not (dist / 'social' / kind / f'{alias}.png').is_file():
                alias_social_failures += 1
    check('les anciennes URLs de livres redirigent vers les fiches canoniques', alias_html_failures == 0, failures=alias_html_failures)
    check('les anciens visuels sociaux carrés et story restent disponibles', alias_social_failures == 0, failures=alias_social_failures)

    legacy_redirect_failures = 0
    legacy_redirects_path = dist / 'legacy-redirects.json'
    legacy_redirects = []
    if legacy_redirects_path.is_file():
        try:
            legacy_redirects = json.loads(legacy_redirects_path.read_text(encoding='utf-8'))
        except (ValueError, TypeError):
            legacy_redirect_failures += 1
    else:
        legacy_redirect_failures += 1
    redirect_map = {
        entry.get('from'): entry.get('to')
        for entry in legacy_redirects
        if isinstance(entry, dict) and isinstance(entry.get('from'), str)
    } if isinstance(legacy_redirects, list) else {}
    for merged_id, target in merged_ids.items():
        if redirect_map.get(f'#book-{merged_id}') != f'/livres/{target}':
            legacy_redirect_failures += 1
    check('les fragments des identifiants fusionnés aboutissent aux fiches canoniques', legacy_redirect_failures == 0, failures=legacy_redirect_failures)

    total_bytes = sum(path.stat().st_size for path in files)
    max_file_bytes = max((path.stat().st_size for path in files), default=0)
    check('aucun fichier ne dépasse la recommandation Netlify de 10 MiB', max_file_bytes <= MAX_FILE_BYTES, maxFileBytes=max_file_bytes)

    home_html = (dist / 'index.html').read_text(encoding='utf-8', errors='replace') if (dist / 'index.html').is_file() else ''
    library_html = (dist / 'bibliotheque' / 'index.html').read_text(encoding='utf-8', errors='replace') if (dist / 'bibliotheque' / 'index.html').is_file() else ''
    check('les étagères évolutives sont présentes sur les deux pages principales', 'data-evolving-library' in home_html and 'data-evolving-library' in library_html)
    pagination_files = [
        path for path in (dist / 'bibliotheque').rglob('*.html')
        if 'page' in path.relative_to(dist / 'bibliotheque').parts
    ] if (dist / 'bibliotheque').exists() else []
    heavy_pagination = [
        path for path in pagination_files
        if 'data-evolving-library' in path.read_text(encoding='utf-8', errors='replace')
    ]
    check('les pages de pagination ne rechargent pas tout le catalogue interactif', not heavy_pagination and len(pagination_files) == EXPECTED_PAGINATION_PAGES, paginationPages=len(pagination_files), expectedPaginationPages=EXPECTED_PAGINATION_PAGES, heavyPages=len(heavy_pagination))

    html_hits = {rule: 0 for rule in FORBIDDEN_HTML}
    any_hits = {rule: 0 for rule in FORBIDDEN_ANY}
    noindex_missing = 0
    for path in html_files:
        text = path.read_text(encoding='utf-8', errors='replace')
        if '<meta name="robots" content="noindex, nofollow">' not in text:
            noindex_missing += 1
        for rule in FORBIDDEN_HTML:
            html_hits[rule] += text.count(rule)
        for rule in FORBIDDEN_ANY:
            any_hits[rule] += text.count(rule)
    check('chaque page HTML reste noindex pendant les validations', noindex_missing == 0, pagesWithoutNoindex=noindex_missing)
    check('aucun formulaire, lien ou marqueur d’édition dans le HTML', not any(html_hits.values()), forbiddenMarkers=sum(html_hits.values()))
    check('aucun chemin privé ou service Firebase dans le HTML', not any(any_hits.values()), forbiddenMarkers=sum(any_hits.values()))

    js_hits = {rule: 0 for rule in FORBIDDEN_JS}
    for path in js_files:
        text = path.read_text(encoding='utf-8', errors='replace')
        for rule in FORBIDDEN_JS:
            js_hits[rule] += text.count(rule)
    check('aucun stockage navigateur ni écriture dans les scripts', not any(js_hits.values()), forbiddenMarkers=sum(js_hits.values()))

    static_report_path = ROOT / 'reports' / 'static-report.json'
    static = json.loads(static_report_path.read_text()) if static_report_path.exists() else {}
    check('contrôle statique sans erreur ni avertissement', not static.get('errors') and not static.get('warnings') and static.get('htmlFiles') == len(html_files), localReferences=static.get('localReferences'), errors=len(static.get('errors', [])), warnings=len(static.get('warnings', [])))
    check('couvertures et visuels sociaux présents', static.get('images', {}).get('covers', {}).get('count') == EXPECTED_COVERS and static.get('images', {}).get('social', {}).get('count') == EXPECTED_SOCIAL_PNGS, covers=static.get('images', {}).get('covers', {}).get('count'), socialPngs=static.get('images', {}).get('social', {}).get('count'))
    check('indexation bloquée pendant les validations', static.get('demoMode') is True and static.get('sitemapFiles') == 0, demoMode=static.get('demoMode'), sitemapFiles=static.get('sitemapFiles'))

    content_report_path = ROOT / 'reports' / 'content-report.json'
    content = json.loads(content_report_path.read_text()) if content_report_path.exists() else {}
    check('avertissements arbitrés et blocages humains toujours explicites', not content.get('errors') and len(content.get('warnings', [])) == EXPECTED_WARNINGS and len(content.get('productionBlockers', [])) == EXPECTED_PRODUCTION_BLOCKERS, warnings=len(content.get('warnings', [])), productionBlockers=len(content.get('productionBlockers', [])))

    if args.deploy:
        headers = dist / '_headers'
        check('en-têtes Netlify et noindex de prévisualisation présents', headers.is_file() and 'X-Robots-Tag: noindex, nofollow' in headers.read_text() and 'Content-Security-Policy:' in headers.read_text())
        forbidden_extensions = {'.map', '.md', '.toml', '.log', '.py', '.ts', '.tsx', '.jsx', '.mjs', '.cjs', '.yaml', '.yml'}
        forbidden_directories = {'node_modules', 'reports', 'tests', 'test-results', 'playwright-report'}
        exposed = [
            path for path in files
            if path.suffix.lower() in forbidden_extensions
            or path.name.endswith('.optimizing')
            or path.name.startswith('.env')
            or any(part in forbidden_directories for part in path.relative_to(dist).parts)
        ]
        check('aucun source, test, rapport ou document de travail dans le dossier de déploiement', not exposed, exposedFiles=len(exposed))

    errors = [item['name'] for item in checks if not item['ok']]
    report = {
        'checks': checks,
        'errors': errors,
        'aggregate': {
            'checkCount': len(checks),
            'htmlFiles': len(html_files),
            'jsFiles': len(js_files),
            'counts': counts,
            'flags': flags,
            'aliases': len(aliases),
            'mergedIds': len(merged_ids),
            'aliasHtmlFailures': alias_html_failures,
            'aliasSocialFailures': alias_social_failures,
            'legacyRedirectFailures': legacy_redirect_failures,
            'localReferences': static.get('localReferences'),
            'covers': static.get('images', {}).get('covers', {}).get('count'),
            'socialPngs': static.get('images', {}).get('social', {}).get('count'),
            'totalBytes': total_bytes,
            'maxFileBytes': max_file_bytes,
            'paginationPages': len(pagination_files),
        },
        'deploymentPerformed': False,
        'firebaseExecuted': False,
        'privacy': 'Rapport agrégé sans titres, noms, identifiants, slugs, textes ou URLs personnelles.',
    }
    report_path = Path(args.report)
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    os.chmod(report_path, 0o600)
    print(json.dumps({'ok': not errors, 'errors': errors, 'aggregate': report['aggregate']}, ensure_ascii=False))
    return 0 if not errors else 1


if __name__ == '__main__':
    raise SystemExit(main())
