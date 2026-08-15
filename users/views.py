from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import render, redirect
from .models import UserAccount, Notification, PlatformSettings, FamilyMember, MedCoinLedger
from .serializers import (
    UserAccountSerializer,
    NotificationSerializer,
    PlatformSettingsSerializer,
    FamilyMemberSerializer,
)

@api_view(['GET'])
@permission_classes([AllowAny])
def get_users_view(request):
    users = UserAccount.objects.all().order_by('id')
    serializer = UserAccountSerializer(users, many=True)
    return Response({
        'success': True,
        'users': serializer.data,
        'count': len(serializer.data)
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    phone = request.data.get('phone')
    user_id = request.data.get('user_id')
    
    user = None
    if user_id:
        user = UserAccount.objects.filter(id=user_id).first()
    elif phone:
        user = UserAccount.objects.filter(phone=phone).first()
        
    if not user:
        if phone:
            user = UserAccount.objects.create(
                id=f"u-patient-{UserAccount.objects.count() + 1}",
                phone=phone,
                full_name=request.data.get('full_name', 'Yangi Bemor'),
                role='PATIENT',
                medcoins=50
            )
        elif user_id:
            user = UserAccount.objects.create(
                id=user_id,
                phone='+998901112233',
                full_name=request.data.get('role', 'Demo User'),
                role=request.data.get('role', 'PATIENT'),
                medcoins=50
            )
        else:
            return Response({'success': False, 'message': 'Foydalanuvchi topilmadi'}, status=status.HTTP_404_NOT_FOUND)

    serializer = UserAccountSerializer(user)
    return Response({
        'success': True,
        'token': f'demo-jwt-token-for-{user.id}',
        'user': serializer.data
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def me_view(request):
    user_id = request.headers.get('X-User-Id') or request.query_params.get('user_id') or 'u-patient-1'
    user = UserAccount.objects.filter(id=user_id).first()
    if not user:
        user = UserAccount.objects.first()
    if not user:
        return Response({'success': False, 'message': 'Foydalanuvchi topilmadi'}, status=status.HTTP_404_NOT_FOUND)
    serializer = UserAccountSerializer(user)
    return Response({
        'success': True,
        'user': serializer.data,
        **serializer.data
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def notifications_view(request, user_id=None):
    if user_id:
        notifs = Notification.objects.filter(user_id=user_id).order_by('-sent_at')
    else:
        notifs = Notification.objects.all().order_by('-sent_at')[:20]
    serializer = NotificationSerializer(notifs, many=True)
    return Response({'success': True, 'notifications': serializer.data})


@api_view(['GET', 'PUT', 'PATCH'])
@permission_classes([AllowAny])
def platform_settings_view(request):
    settings_obj = PlatformSettings.get_solo()

    if request.method == 'GET':
        data = PlatformSettingsSerializer(settings_obj).data
        return Response({'success': True, 'settings': data})

    # Admin update
    ser = PlatformSettingsSerializer(settings_obj, data=request.data, partial=True)
    if ser.is_valid():
        ser.save()
        fresh = PlatformSettings.get_solo()
        return Response({
            'success': True,
            'message': 'Platforma sozlamalari saqlandi',
            'settings': PlatformSettingsSerializer(fresh).data
        })
    return Response({'success': False, 'errors': ser.errors}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def family_members_view(request, user_id):
    user = UserAccount.objects.filter(id=user_id).first()
    if not user:
        return Response({'success': False, 'message': 'Foydalanuvchi topilmadi'}, status=404)

    if request.method == 'GET':
        members = FamilyMember.objects.filter(owner=user).order_by('-created_at')
        return Response({
            'success': True,
            'members': FamilyMemberSerializer(members, many=True).data
        })

    data = request.data
    mid = data.get('id') or f"fm-{user_id}-{FamilyMember.objects.filter(owner=user).count() + 1}"
    member = FamilyMember.objects.create(
        id=mid,
        owner=user,
        full_name=data.get('full_name', 'Oila a\'zosi'),
        relation=data.get('relation', 'Oila a\'zosi'),
        phone=data.get('phone', ''),
        birth_year=data.get('birth_year')
    )
    return Response({
        'success': True,
        'member': FamilyMemberSerializer(member).data
    }, status=201)


@api_view(['DELETE'])
@permission_classes([AllowAny])
def family_member_delete_view(request, user_id, member_id):
    deleted, _ = FamilyMember.objects.filter(id=member_id, owner_id=user_id).delete()
    if not deleted:
        return Response({'success': False, 'message': 'Topilmadi'}, status=404)
    return Response({'success': True, 'message': 'O\'chirildi'})


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def medcoins_view(request, user_id):
    user = UserAccount.objects.filter(id=user_id).first()
    if not user:
        return Response({'success': False, 'message': 'Foydalanuvchi topilmadi'}, status=404)

    if request.method == 'GET':
        ledger = MedCoinLedger.objects.filter(user=user).order_by('-created_at')[:20]
        return Response({
            'success': True,
            'balance': user.medcoins,
            'ledger': [
                {'id': x.id, 'amount': x.amount, 'reason': x.reason, 'created_at': x.created_at.isoformat()}
                for x in ledger
            ]
        })

    amount = int(request.data.get('amount', 0))
    reason = request.data.get('reason', 'Health Quiz')
    if amount == 0:
        return Response({'success': False, 'message': 'amount kerak'}, status=400)

    user.medcoins = max(0, (user.medcoins or 0) + amount)
    user.save(update_fields=['medcoins'])
    entry = MedCoinLedger.objects.create(
        id=f"mc-{user.id}-{MedCoinLedger.objects.count() + 1}",
        user=user,
        amount=amount,
        reason=reason
    )
    return Response({
        'success': True,
        'balance': user.medcoins,
        'entry': {'id': entry.id, 'amount': entry.amount, 'reason': entry.reason}
    })


# Template page helpers (existing)
def home_redirect(request):
    return redirect('/patient/')

def switch_role_view(request, role):
    return redirect('/')

def reset_demo_view(request):
    return redirect('/')
