from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Cart, CartItem
from .serializers import (
    AddCartItemSerializer,
    CartItemSerializer,
    CartSerializer,
    UpdateCartItemSerializer,
)


def get_or_create_user_cart(user):
    cart, _ = Cart.objects.get_or_create(user=user)
    return cart


def validate_stock(product, quantity):
    if quantity > product.stock:
        return False
    return True

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_cart(request):
    cart = get_or_create_user_cart(request.user)
    serializer = CartSerializer(cart)
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_item_to_cart(request):
    serializer = AddCartItemSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    cart = get_or_create_user_cart(request.user)
    product = serializer.validated_data["product"]
    quantity = serializer.validated_data["quantity"]

    cart_item = CartItem.objects.filter(cart=cart, product=product).first()
    final_quantity = quantity

    if cart_item:
        final_quantity = cart_item.quantity + quantity

    if not validate_stock(product, final_quantity):
        return Response(
            {"detail": "Requested quantity exceeds available stock."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if cart_item:
        cart_item.quantity = final_quantity
        cart_item.save(update_fields=["quantity"])
    else:
        cart_item = CartItem.objects.create(cart=cart, product=product, quantity=quantity)

    return Response(CartItemSerializer(cart_item).data, status=status.HTTP_201_CREATED)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def update_cart_item_quantity(request, item_id):
    serializer = UpdateCartItemSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    cart = get_or_create_user_cart(request.user)
    cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)
    quantity = serializer.validated_data["quantity"]

    if not validate_stock(cart_item.product, quantity):
        return Response(
            {"detail": "Requested quantity exceeds available stock."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    cart_item.quantity = quantity
    cart_item.save(update_fields=["quantity"])
    return Response(CartItemSerializer(cart_item).data)


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def remove_cart_item(request, item_id):
    cart = get_or_create_user_cart(request.user)
    cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)
    cart_item.delete()
    return Response({"detail": "Item removed from cart."}, status=status.HTTP_200_OK)