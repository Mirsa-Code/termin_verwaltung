from django.db import models
from django.contrib.auth.models import User

# Modell für Termine
class Appointment(models.Model):
    date = models.DateField()
    time = models.TimeField()
    duration = models.PositiveIntegerField()
    location = models.CharField(max_length=100)
    # Sie können weitere Felder hinzufügen, je nach Bedarf
# 
# Modell für Terminanfragen
class Termin(models.Model):
    Vorname = models.CharField(max_length=100)
    Name = models.CharField(max_length=100)
    E_Mail = models.EmailField()  
    Telefon = models.CharField(max_length=20, blank=True, null=True)
    Terminwunsch = models.DateField()
    Terminbestätigung_per = models.CharField(max_length=10, choices=[('E-Mail', 'E-Mail'), ('Telefon', 'Telefon')])
    Datenverarbeitung_bestätigt = models.BooleanField(default=False)
    activation_token = models.CharField(max_length=100, blank=True)
    is_active = models.BooleanField()
   
    def __str__(self):
        return self.Name  

# Modell für Nachrichten
class Nachricht(models.Model):
    termin = models.ForeignKey(Termin, on_delete=models.CASCADE)
    text = models.TextField()
    erstellt_am = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'Nachricht für {self.termin.Name}'  

# Benutzermodell (hier sollte beachtet werden, dass es bereits ein Benutzermodell von Django gibt)
class User(models.Model):
    activation_token = models.ForeignKey(Termin, on_delete=models.CASCADE)
