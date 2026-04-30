from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    # Supabase table uses password_hash instead of password.
    # Keep Django field name as `password` while mapping to existing column.
    password = models.CharField(max_length=128, db_column='password_hash')
    is_customer = models.BooleanField(default=True)
    is_staff_member = models.BooleanField(default=False)

    def __str__(self):
        return self.username