def role_context(request):
    return {
        'current_role': request.session.get('role', 'PATIENT')
    }
