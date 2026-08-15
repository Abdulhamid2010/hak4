from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.views.static import serve
from users.views import platform_settings_view
from users.spa import spa_view
from clinics.views import doctors_list_view

urlpatterns = [
    path('django-admin/', admin.site.urls),

    # REST API
    path('api/auth/', include('users.api_urls')),
    path('api/settings', platform_settings_view, name='api_settings'),
    path('api/settings/', platform_settings_view, name='api_settings_slash'),
    path('api/clinics/', include('clinics.api_urls')),
    path('api/doctors', doctors_list_view, name='api_doctors'),
    path('api/doctors/', doctors_list_view, name='api_doctors_slash'),
    path('api/queue/', include('queue_app.api_urls')),
    path('api/appointments/', include('appointments.api_urls')),
    path('api/prescriptions/', include('prescriptions.api_urls')),
    path('api/analytics/', include('users.analytics_urls')),

    # Static files serving for Gunicorn / production
    re_path(r'^static/(?P<path>.*)$', serve, {'document_root': settings.BASE_DIR / 'static'}),

    # React SPA (all other routes) — fullstack single entry
    re_path(r'^.*$', spa_view, name='spa'),
]
