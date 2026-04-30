from django.urls import path
from .views import (
    add_item_to_cart,
    get_cart,
    remove_cart_item,
    update_cart_item_quantity,
)

urlpatterns = [
    path("cart/", get_cart),
    path("cart/items/", add_item_to_cart),
    path("cart/items/<int:item_id>/", update_cart_item_quantity),
    path("cart/items/<int:item_id>/remove/", remove_cart_item),
]
