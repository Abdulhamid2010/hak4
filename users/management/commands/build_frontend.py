"""
Build React SPA into Django static/spa — fullstack single server.
Usage: python manage.py build_frontend
"""
import subprocess
import sys
from pathlib import Path
from django.core.management.base import BaseCommand, CommandError


class Command(BaseCommand):
    help = 'Vite frontend ni static/spa ga build qiladi (Django orqali serve)'

    def handle(self, *args, **options):
        root = Path(__file__).resolve().parents[3]
        frontend = root / 'frontend'
        if not frontend.exists():
            raise CommandError(f'frontend papka topilmadi: {frontend}')

        node = Path(sys.executable).parent  # unlikely to have npm
        # Prefer node from PATH / cursor-agent
        vite_js = frontend / 'node_modules' / 'vite' / 'bin' / 'vite.js'
        if not vite_js.exists():
            raise CommandError('frontend/node_modules topilmadi. Avval npm install qiling.')

        self.stdout.write('Building SPA -> static/spa ...')
        # Find node.exe
        import shutil
        import os
        node_bin = shutil.which('node')
        if not node_bin:
            local_appdata = os.environ.get('LOCALAPPDATA', '')
            candidates = [
                Path(local_appdata) / 'cursor-agent' / 'versions' / '2026.08.11-e8db854' / 'node.exe',
                Path('C:/Program Files/nodejs/node.exe'),
            ]
            for c in candidates:
                if c.exists():
                    node_bin = str(c)
                    break
        if not node_bin:
            raise CommandError('node topilmadi')

        result = subprocess.run(
            [node_bin, str(vite_js), 'build'],
            cwd=str(frontend),
            capture_output=True,
            text=True,
        )
        if result.returncode != 0:
            self.stderr.write(result.stdout)
            self.stderr.write(result.stderr)
            raise CommandError('Vite build xato')
        self.stdout.write(self.style.SUCCESS('OK — endi faqat: python manage.py runserver'))
        self.stdout.write('Ochish: http://127.0.0.1:8000/')
