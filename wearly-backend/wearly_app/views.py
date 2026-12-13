from django.shortcuts import render
import random
from datetime import datetime
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from .models import Booking, Outfit, WishlistItem
from .serializers import BookingSerializer, OutfitSerializer

# Create your views here.

@api_view(["POST"])
@permission_classes([AllowAny])
def signup_view(request):
    name = request.data.get("name", "").strip()
    email = request.data.get("email", "").strip().lower()
    password = request.data.get("password", "")

    if not name:
        return Response(
            {"error": "Please enter your full name."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if not email or "@" not in email:
        return Response(
            {"error": "Please enter a valid email address."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if len(password) < 6:
        return Response(
            {"error": "Password must be at least 6 characters long."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if (
        User.objects.filter(username=email).exists()
        or User.objects.filter(email=email).exists()
    ):
        return Response(
            {"error": "An account with this email already exists."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
        first_name=name,
    )
    token, _ = Token.objects.get_or_create(user=user)

    return Response(
        {
            "token": token.key,
            "user": {
                "id": user.id,
                "name": user.first_name or user.username,
                "email": user.email,
            },
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(["POST"])
@permission_classes([AllowAny])
def login_view(request):
    email = request.data.get("email", "").strip().lower()
    password = request.data.get("password", "")

    if not email or not password:
        return Response(
            {"error": "Please enter both email and password."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user = authenticate(username=email, password=password)

    if not user:
        matched_user = User.objects.filter(email=email).first()
        if matched_user:
            user = authenticate(username=matched_user.username, password=password)

    if not user:
        return Response(
            {"error": "Invalid email or password."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    token, _ = Token.objects.get_or_create(user=user)

    return Response(
        {
            "token": token.key,
            "user": {
                "id": user.id,
                "name": user.first_name or user.username,
                "email": user.email,
            },
        }
    )


@api_view(["GET", "PATCH"])
@permission_classes([IsAuthenticated])
def profile_view(request):
    user = request.user

    if request.method == "PATCH":
        name = request.data.get("name", "").strip()
        if not name:
            return Response(
                {"error": "Name cannot be empty."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        user.first_name = name
        user.save()

    return Response(
        {
            "id": user.id,
            "name": user.first_name or user.username,
            "email": user.email,
        }
    )


@api_view(["GET"])
@permission_classes([AllowAny])
def outfit_list_view(request):
    queryset = Outfit.objects.all()

    q = request.query_params.get("q", "").strip()
    occasion = request.query_params.get("occasion", "").strip()
    size = request.query_params.get("size", "").strip()
    sort = request.query_params.get("sort", "").strip()

    if q:
        queryset = queryset.filter(
            Q(name__icontains=q)
            | Q(category__icontains=q)
            | Q(occasion__icontains=q)
        )

    if occasion and occasion.lower() != "all":
        queryset = queryset.filter(occasion__iexact=occasion)

    if sort == "price-asc":
        queryset = queryset.order_by("price")
    elif sort == "price-desc":
        queryset = queryset.order_by("-price")
    elif sort == "rating-desc":
        queryset = queryset.order_by("-rating")

    outfits = list(queryset)
    if size and size.lower() != "all":
        outfits = [o for o in outfits if size in (o.sizes or [])]

    serializer = OutfitSerializer(
        outfits,
        many=True,
        context={"request": request},
    )
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([AllowAny])
def outfit_detail_view(request, pk):
    outfit = get_object_or_404(Outfit, pk=pk)
    serializer = OutfitSerializer(outfit, context={"request": request})
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([AllowAny])
def outfit_availability_view(request, pk):
    outfit = get_object_or_404(Outfit, pk=pk)
    active_bookings = Booking.objects.filter(outfit=outfit, status="Confirmed")

    data = [
        {
            "booking_id": b.booking_id,
            "size": b.size,
            "rental_date": str(b.rental_date),
            "return_date": str(b.return_date),
        }
        for b in active_bookings
    ]
    return Response(data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def wishlist_view(request):
    items = WishlistItem.objects.filter(user=request.user).select_related("outfit")
    outfits = [item.outfit for item in items]
    serializer = OutfitSerializer(
        outfits,
        many=True,
        context={"request": request},
    )
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def wishlist_toggle_view(request):
    outfit_id = request.data.get("outfit_id")
    if not outfit_id:
        return Response(
            {"error": "outfit_id is required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    outfit = get_object_or_404(Outfit, pk=outfit_id)
    existing = WishlistItem.objects.filter(user=request.user, outfit=outfit).first()

    if existing:
        existing.delete()
        wishlisted = False
    else:
        WishlistItem.objects.create(user=request.user, outfit=outfit)
        wishlisted = True

    return Response({"wishlisted": wishlisted, "outfit_id": outfit.id})


@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def bookings_view(request):
    if request.method == "GET":
        user_bookings = Booking.objects.filter(user=request.user).select_related("outfit")
        serializer = BookingSerializer(user_bookings, many=True)
        return Response(serializer.data)

    outfit_id = request.data.get("outfit_id")
    size = str(request.data.get("size", "")).strip()
    rental_date_str = str(request.data.get("rental_date", "")).strip()
    return_date_str = str(request.data.get("return_date", "")).strip()

    if not outfit_id or not size or not rental_date_str or not return_date_str:
        return Response(
            {"error": "outfit_id, size, rental_date, and return_date are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    outfit = get_object_or_404(Outfit, pk=outfit_id)

    try:
        rental_date = datetime.strptime(rental_date_str, "%Y-%m-%d").date()
        return_date = datetime.strptime(return_date_str, "%Y-%m-%d").date()
    except ValueError:
        return Response(
            {"error": "Dates must be in YYYY-MM-DD format."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    today = timezone.localdate()
    if rental_date < today:
        return Response(
            {"error": "Rental date cannot be in the past."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if return_date < rental_date:
        return Response(
            {"error": "Return date cannot be before the rental date."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    conflict = Booking.objects.filter(
        outfit=outfit,
        size=size,
        status="Confirmed",
        rental_date__lte=return_date,
        return_date__gte=rental_date,
    ).first()

    if conflict:
        return Response(
            {
                "error": (
                    f"{outfit.name} (Size {size}) is already booked from "
                    f"{conflict.rental_date} to {conflict.return_date}."
                )
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    days = (return_date - rental_date).days + 1
    total = outfit.price * days

    booking_id = f"WY-{today.year}-{random.randint(1000, 9999)}"
    while Booking.objects.filter(booking_id=booking_id).exists():
        booking_id = f"WY-{today.year}-{random.randint(1000, 9999)}"

    booking = Booking.objects.create(
        booking_id=booking_id,
        user=request.user,
        outfit=outfit,
        size=size,
        rental_date=rental_date,
        return_date=return_date,
        days=days,
        price_per_day=outfit.price,
        total=total,
        status="Confirmed",
    )

    serializer = BookingSerializer(booking)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(["PATCH", "POST"])
@permission_classes([IsAuthenticated])
def cancel_booking_view(request, booking_id):
    booking = get_object_or_404(
        Booking,
        booking_id=booking_id,
        user=request.user,
    )
    booking.status = "Cancelled"
    booking.save()

    serializer = BookingSerializer(booking)
    return Response(serializer.data)