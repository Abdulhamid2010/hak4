from django.urls import path
from .views import clinics_list_view, clinic_detail_view, doctors_list_view, clinic_doctors_view

urlpatterns = [
    path('', clinics_list_view, name='clinics_list'),
    path('<str:pk>', clinic_detail_view, name='clinic_detail'),
    path('<str:clinic_id>/doctors', clinic_doctors_view, name='clinic_doctors'),
    path('doctors/', doctors_list_view, name='clinics_doctors_all'),
]
