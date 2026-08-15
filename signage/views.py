from django.shortcuts import render

def tv_display_view(request):
    return render(request, 'index.html')
