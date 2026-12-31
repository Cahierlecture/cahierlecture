"""Copie le build statique vers le dossier de déploiement, sans rien déployer."""
from __future__ import annotations

import json
import os
from pathlib import Path
import shutil
import sys

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
DEPLOY = ROOT.parent / 'public-package-deploy'
REPORT = ROOT / 'reports' / 'deploy-preparation.json'
MAX_FILE_BYTES = 10 * 1024 * 1024
HEADERS = """/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'
  X-Robots-Tag: noindex, nofollow
"""
FORBIDDEN_EXTENSIONS = {'.map', '.md', '.toml', '.log', '.py', '.ts', '.tsx', '.jsx', '.mjs', '.cjs', '.yaml', '.yml'}
FORBIDDEN_DIRECTORIES = {'node_modules', 'reports', 'tests', 'test-results', 'playwright-report'}


def main() -> int:
    if not (DIST / 'index.html').is_file():
        raise SystemExit('Build absent : exécutez d’abord npm run build.')
    if DEPLOY.exists():
        headers = DEPLOY / '_headers'
        if '--force' not in sys.argv or not headers.is_file() or headers.read_text(encoding='utf-8') != HEADERS:
            raise SystemExit(f'Refus d’écraser {DEPLOY} : utilisez --force uniquement si ce dossier est bien une ancienne sortie de ce générateur.')
        shutil.rmtree(DEPLOY)

    shutil.copytree(DIST, DEPLOY)
    (DEPLOY / '_headers').write_text(HEADERS, encoding='utf-8')

    files = [path for path in DEPLOY.rglob('*') if path.is_file()]
    exposed = [
        path for path in files
        if path.suffix.lower() in FORBIDDEN_EXTENSIONS
        or path.name.endswith('.optimizing')
        or path.name.startswith('.env')
        or any(part in FORBIDDEN_DIRECTORIES for part in path.relative_to(DEPLOY).parts)
    ]
    max_file_bytes = max((path.stat().st_size for path in files), default=0)
    total_bytes = sum(path.stat().st_size for path in files)
    errors = []
    if exposed:
        errors.append('Fichiers de travail ou sources présents dans le dossier statique.')
    if max_file_bytes > MAX_FILE_BYTES:
        errors.append('Un fichier dépasse la recommandation Netlify de 10 MiB.')

    for directory in [DEPLOY, *(path for path in DEPLOY.rglob('*') if path.is_dir())]:
        os.chmod(directory, 0o755)
    for path in files:
        os.chmod(path, 0o644)

    report = {
        'ok': not errors,
        'errors': errors,
        'aggregate': {
            'files': len(files),
            'htmlFiles': sum(path.suffix == '.html' for path in files),
            'totalBytes': total_bytes,
            'maxFileBytes': max_file_bytes,
            'headersPresent': (DEPLOY / '_headers').is_file(),
        },
        'deploymentPerformed': False,
        'privacy': 'Compteurs agrégés uniquement, sans noms de fichiers ni URLs personnelles.',
    }
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    os.chmod(REPORT, 0o600)
    print(json.dumps(report, ensure_ascii=False))
    return 0 if not errors else 1


if __name__ == '__main__':
    raise SystemExit(main())
