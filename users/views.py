from django.shortcuts import render
from django.contrib.auth import authenticate, login, logout
from django.shortcuts import redirect
from .forms import LoginForms, RegisterForm

# Create your views here.
def erro_403_redirect(request, reason=""):
    return redirect('pagina001')

def logonP(request):
    form = LoginForms()
    if request.method == 'POST':
        form = LoginForms(data=request.POST)
        if form.is_valid():
            nome = request.POST.get('user_form')
            senha = request.POST.get('password_form')
            user = authenticate(username=nome, password=senha)
            if user:
                login(request, user)
                return redirect('pagina001')
            else:
                return redirect('register')
    context = {'formu': form}
    return render(request, 'html/login.html', context)


def registerP(request):
    if request.method == 'POST':
        form = RegisterForm(data=request.POST)
        if form.is_valid():
            new_user = form.save()
            login(request, new_user)
            return redirect('pagina001')
    else:
        form = RegisterForm()

    context = {'form': form}
    return render(request, 'html/register.html', context)


def LogoutP(request):
    logout(request)
    return redirect('/')

