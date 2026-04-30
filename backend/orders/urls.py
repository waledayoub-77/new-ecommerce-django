from django.urls import path
from .views import checkout, order_detail, order_history

urlpatterns = [
    path("orders/checkout/", checkout),
    path("orders/", order_history),
    path("orders/<int:order_id>/", order_detail),
]
