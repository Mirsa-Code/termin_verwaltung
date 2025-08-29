from django.shortcuts import render, redirect
from django.http import HttpResponse
from .models import Termin, Nachricht , Appointment , User
from .forms import TerminForm, NachrichtForm
import calendar
import datetime
from typing import Protocol
from termin_verwaltung.settings import EMAIL_HOST_USER

from django.contrib.auth import login, logout, authenticate, get_user_model
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.template.loader import render_to_string
from django.contrib.sites.shortcuts import get_current_site
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.utils.encoding import force_bytes, force_str
from django.core.mail import EmailMessage


from .decorators import user_not_authenticated
from .tokens import account_activation_token
import logging


def termin_detail(request, termin_id):
    termin = Termin.objects.get(id=termin_id)
    nachrichten = Nachricht.objects.filter(termin=termin)
    return render(request, 'termin_detail.html', {'termin': termin, 'nachrichten': nachrichten})

def activate(request, uidb64, token):
    

    try:
        uid = force_str(urlsafe_base64_decode(uidb64))
        user = Termin.objects.get(pk=uid)
        
    except:
        user = None

    if user is not None and account_activation_token.check_token(user, token):
        user.is_active = True
        user.activation_token = 0
        
        user.save()

        messages.success(request, "Vielen Dank für die Bestätigung Ihrer E-Mail. Sie können sich jetzt anmelden.")
        return redirect('')
    else:
        messages.error(request, "Aktivierungslink ist ungültig!")

    return HttpResponse('Termin erfolgreich erstellt!')

def activateEmail(request, user, to_email):
    activation_token = account_activation_token.make_token(user)
    mail_subject = "bitte Bestätigung Sie Ihre Termin."
    message = render_to_string("template_activate_account.html", {
        'user': user.Name,
        'domain': get_current_site(request).domain,
        'uid': urlsafe_base64_encode(force_bytes(user.pk)),
        'token': activation_token,
        "protocol": 'https' if request.is_secure() else 'http'
    })
    email = EmailMessage(mail_subject, message, from_email=EMAIL_HOST_USER, to=[to_email])

    if email.send():
        user.activation_token = activation_token
        user.save()
        #termin = Termin.objects.get(id=user.id)
        #activation_token = account_activation_token.make_token(user)
        
        #activation_token.termin = termin
        #activation_token.save()
        
        messages.success(request, f'Lieber <b>{user}</b>, bitte gehen Sie zu Ihrem E-Mail-Posteingang <b>{to_email}</b> und klicken Sie auf den erhaltenen Aktivierungslink, um die Registrierung zu bestätigen und abzuschließen. <b>Hinweis:</b> Überprüfen Sie Ihren Spam-Ordner.')
    else:
        logging.error(f'Fehler beim Senden der Aktivierungs-E-Mail an {to_email}')
        messages.error(request, f'Problem beim Senden einer E-Mail an {to_email}, überprüfen Sie, ob Sie sie korrekt eingegeben haben.')

@user_not_authenticated
def erstelle_termin(request):
    if request.method == 'POST':
        form = TerminForm(request.POST)
        if form.is_valid():
            if form.cleaned_data['Datenverarbeitung_bestätigt']:
                termin = form.save(commit=False)
                termin.is_active = False
                termin.save()
                # Bestätigung des Termins durch den Benutzer
                activateEmail(request, termin, form.cleaned_data['E_Mail'])
                # Nach dem Speichern des Termins, leite den Benutzer zur Termin-Detailseite weiter
                return redirect('/')
            else:
                messages.error(request, "Bitte bestätigen Sie die Datenverarbeitung.")
        else:
            for error in list(form.errors.values()):
                messages.error(request, error)
    else:
        form = TerminForm()
    return render(request, 'cal.html', {'form': form})

def sende_nachricht(request, termin_id):
    termin = Termin.objects.get(id=termin_id)
    if request.method == 'POST':
        form = NachrichtForm(request.POST)
        if form.is_valid():
            nachricht = form.save(commit=False)
            nachricht.termin = termin
            nachricht.save()
            # Nach dem Speichern der Nachricht, leite den Benutzer zur Termin-Detailseite weiter
            return redirect('termin_detail', termin_id=termin.id)
    else:
        form = NachrichtForm()
    return render(request, 'nachricht_senden.html', {'form': form, 'termin': termin})


def termin_list(request):
    termin_list = Termin.objects.all()
    return render(request, 'termin_verwaltung/termin_list.html', {'termin_list': termin_list})


def calendar_view1(request):
    now = datetime.datetime.now()
    year = now.year
    month = now.month

    current_day = datetime.date.today().day

    cal = calendar.TextCalendar(calendar.SUNDAY)

    cal_list = []

    for week in cal.monthdays2calendar(year, month):
        cal_week = []
        for day, date in week:
            if day == 0:
                cal_week.append(('', ''))
            else:
                if day == current_day:
                    cal_week.append((f"{day} (Heute)", date))
                else:
                    cal_week.append((day, date))
        cal_list.append(cal_week)

    return render(request, 'calendar.html', {'calendar': cal_list})


def calendar_view(request):
    appointments = Appointment.objects.all()
    return render(request, 'calendar.html', {'appointments': appointments})
