
from django.contrib.auth.models import User
from django.db import models

# Create your models here.

def default_sizes():
    return ["S", "M", "L", "XL"]


class Outfit(models.Model):
    name = models.CharField(max_length=200)
    category = models.CharField(max_length=100)
    occasion = models.CharField(max_length=100)
    price = models.PositiveIntegerField(help_text="Rental price per day in INR")
    rating = models.FloatField(default=4.5)
    sizes = models.JSONField(default=default_sizes)
    image = models.ImageField(upload_to="outfits/", blank=True, null=True)
    image_url = models.URLField(
        blank=True,
        default="",
        help_text="Optional external image URL if not uploading a file",
    )
    description = models.TextField(blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} ({self.occasion})"


class WishlistItem(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="wishlist_items",
    )
    outfit = models.ForeignKey(
        Outfit,
        on_delete=models.CASCADE,
        related_name="wishlisted_by",
    )
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-added_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["user", "outfit"],
                name="unique_user_outfit_wishlist",
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.outfit.name}"


class Booking(models.Model):
    STATUS_CHOICES = [
        ("Confirmed", "Confirmed"),
        ("Cancelled", "Cancelled"),
    ]

    booking_id = models.CharField(max_length=30, unique=True)
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="bookings",
    )
    outfit = models.ForeignKey(
        Outfit,
        on_delete=models.CASCADE,
        related_name="bookings",
    )
    size = models.CharField(max_length=10)
    rental_date = models.DateField()
    return_date = models.DateField()
    days = models.PositiveIntegerField(default=1)
    price_per_day = models.PositiveIntegerField()
    total = models.PositiveIntegerField()
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Confirmed",
    )
    booked_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-booked_at"]

    def __str__(self):
        return f"{self.booking_id} - {self.outfit.name} ({self.status})"