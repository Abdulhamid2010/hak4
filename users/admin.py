from django.contrib import admin
from .models import UserAccount, Notification, PlatformSettings, FamilyMember, MedCoinLedger

@admin.register(UserAccount)
class UserAccountAdmin(admin.ModelAdmin):
    list_display = ('id', 'full_name', 'phone', 'role', 'clinic_id', 'specialty', 'room_number', 'medcoins')
    list_filter = ('role', 'clinic_id')
    search_fields = ('full_name', 'phone', 'specialty')

@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'title', 'channel', 'read', 'sent_at')
    list_filter = ('channel', 'read')
    search_fields = ('title', 'message', 'user__full_name')

@admin.register(PlatformSettings)
class PlatformSettingsAdmin(admin.ModelAdmin):
    list_display = ('id', 'support_phone', 'support_email', 'updated_at')

@admin.register(FamilyMember)
class FamilyMemberAdmin(admin.ModelAdmin):
    list_display = ('id', 'owner', 'full_name', 'relation', 'phone', 'birth_year', 'created_at')
    search_fields = ('full_name', 'owner__full_name')

@admin.register(MedCoinLedger)
class MedCoinLedgerAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'amount', 'reason', 'created_at')
    search_fields = ('user__full_name', 'reason')
