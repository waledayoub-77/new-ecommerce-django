from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from cart.models import Cart
from .models import Order, OrderItem
from .serializers import OrderSerializer


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def checkout(request):
	cart, _ = Cart.objects.get_or_create(user=request.user)
	cart_items = cart.items.select_related("product").all()

	if not cart_items.exists():
		return Response({"detail": "Your cart is empty."}, status=status.HTTP_400_BAD_REQUEST)

	for item in cart_items:
		if not item.product.is_available:
			return Response(
				{"detail": f"Product '{item.product.name}' is not available."},
				status=status.HTTP_400_BAD_REQUEST,
			)

		if item.quantity > item.product.stock:
			return Response(
				{"detail": f"Not enough stock for '{item.product.name}'."},
				status=status.HTTP_400_BAD_REQUEST,
			)

	with transaction.atomic():
		order = Order.objects.create(user=request.user, total_amount=0)
		total = 0

		for item in cart_items:
			OrderItem.objects.create(
				order=order,
				product=item.product,
				quantity=item.quantity,
				unit_price=item.product.price,
			)

			item.product.stock -= item.quantity
			item.product.save(update_fields=["stock"])

			total += item.product.price * item.quantity

		order.total_amount = total
		order.save(update_fields=["total_amount"])

		cart.items.all().delete()

	return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def order_history(request):
	orders = Order.objects.filter(user=request.user).order_by("-created_at")
	serializer = OrderSerializer(orders, many=True)
	return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def order_detail(request, order_id):
	order = get_object_or_404(Order, id=order_id, user=request.user)
	serializer = OrderSerializer(order)
	return Response(serializer.data)
