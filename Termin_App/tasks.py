from __future__ import absolute_import, unicode_literals
import os
from celery import Celery
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'termin_verwaltung.settings')

# Erstelle die Celery-App
app = Celery('termin_verwaltung')

# Lade die Konfiguration von Django-Einstellungen
app.config_from_object('django.conf:settings', namespace='CELERY')

# Entdecke Aufgaben im Projekt
app.autodiscover_tasks()

# Konfiguriere Django
django.setup()
from django.contrib.sites.shortcuts import get_current_site
from django.template.loader import render_to_string
from django.core.mail import EmailMessage
from django.utils import timezone
from termin_verwaltung.settings import EMAIL_HOST_USER
from Termin_App.models import Termin
import schedule
import time

# Funktion zum Überprüfen von Terminen
def check_appointments():
    # Aktuelles Datum erhalten
    today = timezone.now().date()
    # Datum vor 10 Tagen erhalten
    ten_days_ago = today - timezone.timedelta(days=10)
    # Holen Sie sich Termine, die vor 10 Tagen liegen
    old_appointments = Termin.objects.filter(Terminwunsch__lt = ten_days_ago)
    #print(old_appointments)
    # Für jeden alten Termin eine E-Mail-Erinnerung senden
    for appointment in old_appointments:
        mail_subject = "Erinnerung an den Termin"
        message = render_to_string("erinnerung.html", {
            'user': appointment.Name,
        })
        print(appointment)
        try:
            email = EmailMessage(mail_subject, message, from_email=EMAIL_HOST_USER, to=[appointment.E_Mail])
            if email.send():
                print('E-Mail gesendet an :', appointment.Name , appointment.E_Mail )
            else:
                pass
        except Exception as e:
            print("Fehler beim Senden der E-Mail:", e)
# Funktion zum Planen der E-Mail-Aufgabe
def schedule_email_task():
    print('Start den E-Mail-Tasks')
    #schedule.every(10).seconds.do(check_appointments)
    # Aufgabe täglich um 12:09 Uhr planen
    schedule.every().day.at("12:00").do(check_appointments)
    while True:
        schedule.run_pending()
        time.sleep(1)  # Wartezeit, um den Planer alle Sekunde zu überprüfen
if __name__ == "__main__":
    schedule_email_task()
