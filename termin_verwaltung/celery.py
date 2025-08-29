from __future__ import absolute_import, unicode_literals
import os
from celery import Celery

# تعيين إعدادات Django لتطبيق celery
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'termin_verwaltung.settings')

# إنشاء تطبيق celery
app = Celery('termin_verwaltung')

# تحميل تكوين الخدمة من قواعد إعدادات Django
app.config_from_object('django.conf:settings', namespace='CELERY')

# اكتشاف الوظائف في التطبيق
app.autodiscover_tasks()
