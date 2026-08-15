from django.urls import path
from .views import (
    get_users_view, login_view, me_view, notifications_view,
    platform_settings_view, family_members_view, family_member_delete_view, medcoins_view
)

urlpatterns = [
    path('users', get_users_view, name='get_users'),
    path('login', login_view, name='login'),
    path('me', me_view, name='me'),
    path('notifications', notifications_view, name='notifications'),
    path('notifications/<str:user_id>', notifications_view, name='user_notifications'),
    path('settings', platform_settings_view, name='platform_settings'),
    path('family/<str:user_id>', family_members_view, name='family_members'),
    path('family/<str:user_id>/<str:member_id>', family_member_delete_view, name='family_delete'),
    path('medcoins/<str:user_id>', medcoins_view, name='medcoins'),
]
