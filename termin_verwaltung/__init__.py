from __future__ import absolute_import, unicode_literals

# تأكد من تحميل التطبيق عند بدء تشغيل ورفع الخدمة
from .celery import app as celery_app


__all__ = ('celery_app',)
