import json
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required


# =========================
# REGISTER API
# =========================
def register_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        username = data.get("username")
        password = data.get("password")

        if not username or not password:
            return JsonResponse({"success": False, "message": "Missing fields"})

        if User.objects.filter(username=username).exists():
            return JsonResponse({"success": False, "message": "User exists"})

        User.objects.create_user(username=username, password=password)

        return JsonResponse({"success": True, "message": "Registered successfully"})

    return JsonResponse({"success": False, "message": "Only POST allowed"})


# =========================
# LOGIN API
# =========================
def login_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        username = data.get("username")
        password = data.get("password")

        user = authenticate(request, username=username, password=password)

        if user:
            login(request, user)
            return JsonResponse({"success": True, "message": "Login success"})
        else:
            return JsonResponse({"success": False, "message": "Invalid credentials"})

    return JsonResponse({"success": False, "message": "Only POST allowed"})


# =========================
# DASHBOARD API
# =========================
@login_required
def dashboard_api(request):
    return JsonResponse({
        "success": True,
        "message": "Dashboard loaded",
        "user": request.user.username
    })


# =========================
# LOGOUT API
# =========================
def logout_api(request):
    logout(request)
    return JsonResponse({"success": True, "message": "Logged out"})