from django import forms
from .models import Termin , Nachricht, Appointment, User
from datetime import datetime



class AppointmentForm(forms.ModelForm):
    class Meta:
        model = Appointment
        fields = ['date', 'time', 'duration', 'location']


class TerminForm(forms.ModelForm):
    
    class Meta:
        model = Termin
        fields = ['Name','Vorname','Telefon','E_Mail','Terminwunsch','Terminbestätigung_per','Datenverarbeitung_bestätigt']
        
        widgets = {
            'E_Mail': forms.EmailInput(),
            'Terminwunsch': forms.DateInput(format='%d-%m-%Y', attrs={'type': 'date'}),
        }
    def save(self, commit=True):
        termin = super(TerminForm, self).save(commit=False)
        termin.email = self.cleaned_data['E_Mail']
        if commit:
            termin.save()
        return termin

    def clean_Terminwunsch(self):
        terminwunsch = self.cleaned_data['Terminwunsch']
        if terminwunsch < datetime.now().date():
            raise forms.ValidationError("alte datum kann nicht wünschen")
        return terminwunsch

    

class NachrichtForm(forms.ModelForm):
    class Meta:
        model = Nachricht
        fields = ['text']
        
class UserForm(forms.ModelForm):
    class Meta:
        model = User
        fields ='__all__'
        
        
