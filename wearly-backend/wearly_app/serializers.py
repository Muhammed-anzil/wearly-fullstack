from rest_framework import serializers
from .models import Booking, Outfit


class OutfitSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Outfit
        fields = [
            "id",
            "name",
            "category",
            "occasion",
            "price",
            "rating",
            "sizes",
            "image",
            "description",
        ]

    def get_image(self, obj):
        if obj.image:
            request = self.context.get("request")
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return obj.image_url or ""


class BookingSerializer(serializers.ModelSerializer):
    outfit_id = serializers.IntegerField(source="outfit.id", read_only=True)
    outfit_name = serializers.CharField(source="outfit.name", read_only=True)
    booked_at_display = serializers.SerializerMethodField()

    class Meta:
        model = Booking
        fields = [
            "id",
            "booking_id",
            "outfit_id",
            "outfit_name",
            "size",
            "rental_date",
            "return_date",
            "days",
            "price_per_day",
            "total",
            "status",
            "booked_at",
            "booked_at_display",
        ]

    def get_booked_at_display(self, obj):
        return obj.booked_at.strftime("%d %b %Y")