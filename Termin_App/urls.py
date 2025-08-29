from django.urls import path
from . import views
urlpatterns = [
    #path('', views.termin_list, name='termin_list'),
    path('', views.erstelle_termin, name='erstelle_termin'),
    path('d', views.calendar_view, name='calendar_view'),
    path('activate/<uidb64>/<token>', views.activate, name='activate'),
    
    ]