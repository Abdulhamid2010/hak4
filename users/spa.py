from pathlib import Path
from django.http import HttpResponse, Http404
from django.conf import settings as django_settings


def spa_view(request):
    """Serve the Vite-built React SPA (fullstack — same origin as API)."""
    index_path = Path(django_settings.BASE_DIR) / 'static' / 'spa' / 'index.html'
    if not index_path.exists():
        return HttpResponse(
            '<h1>SPA build topilmadi</h1>'
            '<p>Loyiha ildizidan: <code>cd frontend &amp;&amp; npm run build</code></p>'
            '<p>Keyin: <code>python manage.py runserver</code></p>',
            status=503,
            content_type='text/html; charset=utf-8',
        )
    return HttpResponse(index_path.read_text(encoding='utf-8'), content_type='text/html; charset=utf-8')
