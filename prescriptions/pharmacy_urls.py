from django.urls import path
from users.views import home_redirect

urlpatterns = [
    path('', home_redirect, name='pharmacy_home'),
]
