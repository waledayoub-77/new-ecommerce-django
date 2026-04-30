from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from products.models import Category, Product


class Command(BaseCommand):
    help = "Seed demo categories, products, and a customer account"

    def handle(self, *args, **options):
        categories = [
            "audio",
            "smartphones",
            "computers",
            "gaming",
            "wearables",
        ]

        category_map = {}
        for slug in categories:
            category, _ = Category.objects.get_or_create(
                slug=slug,
                defaults={"name": slug.replace("-", " ").title()},
            )
            category_map[slug] = category

        products_data = [
            {
                "name": "NovaSound Pro Headphones",
                "description": "Wireless over-ear headphones with active noise cancelling and 40-hour battery life.",
                "price": "179.00",
                "stock": 42,
                "category": "audio",
            },
            {
                "name": "PulseBeat Earbuds",
                "description": "Compact earbuds with low-latency mode and clear voice pickup.",
                "price": "89.00",
                "stock": 80,
                "category": "audio",
            },
            {
                "name": "Orbit X Smartphone",
                "description": "6.7-inch display, triple camera system, and all-day battery.",
                "price": "699.00",
                "stock": 28,
                "category": "smartphones",
            },
            {
                "name": "Orbit X Mini",
                "description": "Compact smartphone with flagship performance.",
                "price": "549.00",
                "stock": 31,
                "category": "smartphones",
            },
            {
                "name": "AeroBook Lite 14",
                "description": "Lightweight laptop with 16GB RAM and fast SSD storage.",
                "price": "899.00",
                "stock": 22,
                "category": "computers",
            },
            {
                "name": "DeskCore Mechanical Keyboard",
                "description": "RGB backlit keyboard with tactile switches.",
                "price": "129.00",
                "stock": 56,
                "category": "computers",
            },
            {
                "name": "Striker Gamepad X",
                "description": "Wireless gamepad with customizable triggers.",
                "price": "79.00",
                "stock": 70,
                "category": "gaming",
            },
            {
                "name": "ZenView 27 Monitor",
                "description": "27-inch QHD monitor with 165Hz refresh rate.",
                "price": "339.00",
                "stock": 24,
                "category": "gaming",
            },
            {
                "name": "PulseFit Smart Watch X2",
                "description": "Health tracking, GPS, and 7-day battery.",
                "price": "249.00",
                "stock": 35,
                "category": "wearables",
            },
            {
                "name": "PulseFit Band 3",
                "description": "Affordable fitness tracker with sleep and heart-rate data.",
                "price": "59.00",
                "stock": 94,
                "category": "wearables",
            },
        ]

        for item in products_data:
            Product.objects.update_or_create(
                name=item["name"],
                defaults={
                    "category": category_map[item["category"]],
                    "description": item["description"],
                    "price": item["price"],
                    "stock": item["stock"],
                    "image": "products/seed-placeholder.svg",
                    "is_available": True,
                },
            )

        User = get_user_model()
        if not User.objects.filter(username="demo").exists():
            User.objects.create_user(
                username="demo",
                email="demo@example.com",
                password="Demo12345",
            )

        self.stdout.write(self.style.SUCCESS("Seed data created successfully."))
