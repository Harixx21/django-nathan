from django.conf import settings
from django.urls import path, re_path
from django.views.static import serve

from sweets.views import (
    add_cart_item,
    cart_items,
    cart_table,
    clear_cart,
    health,
    index,
    order_items,
    order_pdf,
    order_table,
    remove_cart_item,
    send_otp,
    submit_order,
    update_cart_item,
    verify_otp,
)


urlpatterns = [
    path("", index, name="home"),
    path("health/", health, name="health"),
    path("cart-table/", cart_table, name="cart_table"),
    path("card-table/", cart_table, name="card_table"),
    path("order-table/", order_table, name="order_table"),
    path("api/cart/", cart_items, name="cart_items"),
    path("api/cart/add/", add_cart_item, name="add_cart_item"),
    path("api/cart/update/", update_cart_item, name="update_cart_item"),
    path("api/cart/remove/", remove_cart_item, name="remove_cart_item"),
    path("api/cart/clear/", clear_cart, name="clear_cart"),
    path("api/auth/send-otp/", send_otp, name="send_otp"),
    path("api/auth/verify-otp/", verify_otp, name="verify_otp"),
    path("api/orders/", order_items, name="order_items"),
    path("api/orders/submit/", submit_order, name="submit_order"),
    path("api/orders/<int:order_id>/pdf/", order_pdf, name="order_pdf"),
    re_path(r"^(?P<path>assets/.*)$", serve, {"document_root": settings.BUILD_DIR}),
    re_path(r"^(?P<path>manifest\.json)$", serve, {"document_root": settings.BUILD_DIR}),
    re_path(r"^(?P<path>favicon\.ico)$", serve, {"document_root": settings.BUILD_DIR}),
    re_path(r"^(?P<path>logo192\.png)$", serve, {"document_root": settings.BUILD_DIR}),
    re_path(r"^(?P<path>logo512\.png)$", serve, {"document_root": settings.BUILD_DIR}),
    re_path(r"^(?P<path>robots\.txt)$", serve, {"document_root": settings.BUILD_DIR}),
    re_path(r"^static/(?P<path>.*)$", serve, {"document_root": settings.BUILD_DIR / "static"}),
]
