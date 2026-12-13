from django.contrib import admin
from .models import Booking, Outfit, WishlistItem


@admin.register(Outfit)
class OutfitAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "category", "occasion", "price", "rating")
    list_filter = ("occasion", "category")
    search_fields = ("name", "category", "occasion")


@admin.register(WishlistItem)
class WishlistItemAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "outfit", "added_at")
    search_fields = ("user__username", "user__email", "outfit__name")


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        "booking_id",
        "user",
        "outfit",
        "size",
        "rental_date",
        "return_date",
        "total",
        "status",
    )
    list_filter = ("status", "size", "rental_date")
    search_fields = ("booking_id", "user__username", "user__email", "outfit__name")