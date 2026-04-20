from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    model = User

    fieldsets = UserAdmin.fieldsets + (
        ("Extra Fields", {
            "fields": ("is_customer", "is_staff_member")
        }),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Extra Fields", {
            "fields": ("is_customer", "is_staff_member")
        }),
    )

    list_display = ("username", "email", "is_customer", "is_staff_member", "is_staff")