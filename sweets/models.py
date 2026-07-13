from django.db import models


class CartItem(models.Model):
    product_name = models.CharField(max_length=120, unique=True)
    category = models.CharField(max_length=60)
    image = models.CharField(max_length=255)
    price = models.CharField(max_length=80)
    description = models.TextField(blank=True)
    quantity = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-updated_at"]

    def __str__(self):
        return f"{self.product_name} x {self.quantity}"
