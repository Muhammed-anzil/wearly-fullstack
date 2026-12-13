from django.urls import path
from . import views

urlpatterns = [
    path("signup/", views.signup_view, name="api-signup"),
    path("login/", views.login_view, name="api-login"),
    path("profile/", views.profile_view, name="api-profile"),
    path("outfits/", views.outfit_list_view, name="api-outfits"),
    path("outfits/<int:pk>/", views.outfit_detail_view, name="api-outfit-detail"),
    path(
        "outfits/<int:pk>/availability/",
        views.outfit_availability_view,
        name="api-outfit-availability",
    ),
    path("wishlist/", views.wishlist_view, name="api-wishlist"),
    path("wishlist/toggle/", views.wishlist_toggle_view, name="api-wishlist-toggle"),
    path("bookings/", views.bookings_view, name="api-bookings"),
    path(
        "bookings/<str:booking_id>/cancel/",
        views.cancel_booking_view,
        name="api-booking-cancel",
    ),
]