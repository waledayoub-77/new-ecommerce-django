from django.db import models
from accounts.models import User
from products.models import Product


class Order(models.Model):
	class Status(models.TextChoices):
		PENDING = "Pending", "Pending"
		PAID = "Paid", "Paid"
		SHIPPED = "Shipped", "Shipped"
		DELIVERED = "Delivered", "Delivered"

	user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="orders")
	total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
	status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self):
		return f"Order #{self.id} - {self.user.username}"


class OrderItem(models.Model):
	order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
	product = models.ForeignKey(Product, on_delete=models.PROTECT)
	quantity = models.PositiveIntegerField()
	unit_price = models.DecimalField(max_digits=10, decimal_places=2)

	@property
	def subtotal(self):
		return self.unit_price * self.quantity

	def __str__(self):
		return f"Order #{self.order.id} - {self.product.name} x {self.quantity}"
