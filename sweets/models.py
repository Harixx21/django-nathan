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


class Order(models.Model):
    customer_name = models.CharField(max_length=120)
    customer_phone = models.CharField(max_length=30, blank=True)
    delivery_location = models.TextField()
    notes = models.TextField(blank=True)
    pdf_file_path = models.CharField(max_length=255, blank=True)
    email_sent = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Order #{self.id} - {self.customer_name}"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name="items", on_delete=models.CASCADE)
    product_name = models.CharField(max_length=120)
    category = models.CharField(max_length=60)
    price = models.CharField(max_length=80)
    quantity = models.PositiveIntegerField(default=1)

    def __str__(self):
        return f"{self.product_name} x {self.quantity}"
