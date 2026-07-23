import json
import random
import time
import urllib.parse
import urllib.request
from pathlib import Path

from django.conf import settings
from django.core.mail import EmailMessage, send_mail
from django.http import FileResponse, Http404, HttpResponse, JsonResponse
from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

from .models import CartItem, Order, OrderItem


OTP_STORE = {}


def index(request):
    return render(request, "index.html")


def health(request):
    return HttpResponse("OK")


def cart_table(request):
    rows = CartItem.objects.all()
    table_rows = "".join(
        f"""
        <tr>
            <td>{item.id}</td>
            <td>{item.product_name}</td>
            <td>{item.category}</td>
            <td>{item.price}</td>
            <td>{item.quantity}</td>
            <td>{item.updated_at:%Y-%m-%d %H:%M}</td>
        </tr>
        """
        for item in rows
    )

    return HttpResponse(
        f"""
        <!doctype html>
        <html>
        <head>
            <meta charset="utf-8">
            <title>Cart Database Table</title>
            <style>
                body {{ font-family: Arial, sans-serif; margin: 32px; color: #3a2014; }}
                table {{ border-collapse: collapse; width: 100%; }}
                th, td {{ border: 1px solid #ddd; padding: 10px; text-align: left; }}
                th {{ background: #fff1d2; }}
                a {{ color: #a73830; font-weight: 700; }}
            </style>
        </head>
        <body>
            <h1>Cart Database Table</h1>
            <p><a href="/">Back to website</a></p>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Updated</th>
                    </tr>
                </thead>
                <tbody>{table_rows or '<tr><td colspan="6">No cart items yet.</td></tr>'}</tbody>
            </table>
        </body>
        </html>
        """
    )


def order_table(request):
    rows = Order.objects.prefetch_related("items").all()
    table_rows = "".join(
        f"""
        <tr>
            <td>{order.id}</td>
            <td>{order.customer_name}</td>
            <td>{order.customer_phone or '-'}</td>
            <td>{order.delivery_location}</td>
            <td>{', '.join(f'{item.product_name} x {item.quantity}' for item in order.items.all())}</td>
            <td>{'Yes' if order.email_sent else 'No'}</td>
            <td><a href="/api/orders/{order.id}/pdf/">PDF</a></td>
            <td>{order.created_at:%Y-%m-%d %H:%M}</td>
        </tr>
        """
        for order in rows
    )

    return HttpResponse(
        f"""
        <!doctype html>
        <html>
        <head>
            <meta charset="utf-8">
            <title>Order Database Table</title>
            <style>
                body {{ font-family: Arial, sans-serif; margin: 32px; color: #3a2014; }}
                table {{ border-collapse: collapse; width: 100%; }}
                th, td {{ border: 1px solid #ddd; padding: 10px; text-align: left; vertical-align: top; }}
                th {{ background: #fff1d2; }}
                a {{ color: #a73830; font-weight: 700; }}
            </style>
        </head>
        <body>
            <h1>Order Database Table</h1>
            <p><a href="/">Back to website</a></p>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Location</th>
                        <th>Items</th>
                        <th>Email Sent</th>
                        <th>PDF</th>
                        <th>Created</th>
                    </tr>
                </thead>
                <tbody>{table_rows or '<tr><td colspan="8">No orders yet.</td></tr>'}</tbody>
            </table>
        </body>
        </html>
        """
    )


def serialize_cart_item(item):
    return {
        "id": item.id,
        "product_name": item.product_name,
        "category": item.category,
        "image": item.image,
        "price": item.price,
        "description": item.description,
        "quantity": item.quantity,
        "created_at": item.created_at.isoformat(),
        "updated_at": item.updated_at.isoformat(),
    }


def serialize_order(order):
    return {
        "id": order.id,
        "customer_name": order.customer_name,
        "customer_phone": order.customer_phone,
        "delivery_location": order.delivery_location,
        "notes": order.notes,
        "email_sent": order.email_sent,
        "pdf_url": f"/api/orders/{order.id}/pdf/",
        "items": [
            {
                "product_name": item.product_name,
                "category": item.category,
                "price": item.price,
                "quantity": item.quantity,
            }
            for item in order.items.all()
        ],
        "created_at": order.created_at.isoformat(),
    }


def parse_json_body(request):
    try:
        return json.loads(request.body.decode("utf-8") or "{}")
    except json.JSONDecodeError:
        return {}


def normalize_phone(phone):
    digits = "".join(ch for ch in str(phone) if ch.isdigit())
    if len(digits) == 12 and digits.startswith("91"):
        digits = digits[2:]
    return digits


def normalize_email(email):
    return str(email or "").strip().lower()


def send_fast2sms_otp(phone, otp):
    if not settings.FAST2SMS_API_KEY:
        if settings.OTP_DEBUG:
            return {"debug": True, "message": "FAST2SMS_API_KEY is not configured."}
        raise RuntimeError("FAST2SMS_API_KEY is not configured.")

    query = urllib.parse.urlencode(
        {
            "route": "otp",
            "variables_values": otp,
            "numbers": phone,
        }
    )
    request = urllib.request.Request(
        f"https://www.fast2sms.com/dev/bulkV2?{query}",
        headers={
            "Authorization": settings.FAST2SMS_API_KEY,
            "Accept": "application/json",
        },
        method="GET",
    )
    with urllib.request.urlopen(request, timeout=10) as response:
        payload = response.read().decode("utf-8")
    return json.loads(payload or "{}")


def send_email_otp(email, otp):
    if not settings.EMAIL_IS_CONFIGURED:
        raise RuntimeError("Email SMTP is not configured.")

    sent = send_mail(
        "Nathan Sweets OTP",
        f"Your Nathan Sweets OTP is {otp}. It is valid for 5 minutes.",
        settings.DEFAULT_FROM_EMAIL,
        [email],
        fail_silently=False,
    )
    return {"sent": sent}


@csrf_exempt
def send_otp(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST is allowed."}, status=405)

    data = parse_json_body(request)
    phone = normalize_phone(data.get("phone") or "")
    email = normalize_email(data.get("email") or "")

    if len(phone) != 10 or phone[0] not in "6789":
        return JsonResponse({"error": "Valid 10 digit Indian mobile number is required."}, status=400)
    if email and ("@" not in email or "." not in email):
        return JsonResponse({"error": "Valid email address is required."}, status=400)

    otp = f"{random.randint(100000, 999999)}"
    expires_at = time.time() + settings.OTP_EXPIRY_SECONDS
    try:
        if settings.FAST2SMS_API_KEY:
            provider_response = send_fast2sms_otp(phone, otp)
            delivery_channel = "phone"
        elif email:
            provider_response = send_email_otp(email, otp)
            delivery_channel = "email"
        else:
            raise RuntimeError("SMS API key is missing and no email is available for OTP.")
    except Exception as error:
        return JsonResponse({"sent": False, "error": str(error)}, status=502)

    OTP_STORE[f"phone:{phone}"] = {"otp": otp, "expires_at": expires_at}
    if email:
        OTP_STORE[f"email:{email}"] = {"otp": otp, "expires_at": expires_at}

    response_data = {
        "sent": True,
        "phone": phone,
        "email": email,
        "delivery_channel": delivery_channel,
        "expires_in": settings.OTP_EXPIRY_SECONDS,
    }
    if settings.OTP_DEBUG:
        response_data["provider_response"] = provider_response
    return JsonResponse(response_data)


@csrf_exempt
def verify_otp(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST is allowed."}, status=405)

    data = parse_json_body(request)
    phone = normalize_phone(data.get("phone") or "")
    otp = "".join(ch for ch in str(data.get("otp") or "") if ch.isdigit())
    destination_key = f"phone:{phone}"
    stored = OTP_STORE.get(destination_key)

    if not stored:
        return JsonResponse({"verified": False, "error": "OTP not found. Please request a new OTP."}, status=400)
    if time.time() > stored["expires_at"]:
        OTP_STORE.pop(destination_key, None)
        return JsonResponse({"verified": False, "error": "OTP expired. Please request a new OTP."}, status=400)
    if otp != stored["otp"]:
        return JsonResponse({"verified": False, "error": "Invalid OTP."}, status=400)

    OTP_STORE.pop(destination_key, None)
    return JsonResponse({"verified": True, "phone": phone})


def draw_wrapped_text(pdf, text, x, y, max_chars=82, line_height=15):
    words = str(text).split()
    line = ""
    for word in words:
        candidate = f"{line} {word}".strip()
        if len(candidate) > max_chars:
            pdf.drawString(x, y, line)
            y -= line_height
            line = word
        else:
            line = candidate
    if line:
        pdf.drawString(x, y, line)
        y -= line_height
    return y


def build_order_pdf(order):
    order_dir = Path(settings.MEDIA_ROOT) / "orders"
    order_dir.mkdir(parents=True, exist_ok=True)
    pdf_path = order_dir / f"order-{order.id}.pdf"

    pdf = canvas.Canvas(str(pdf_path), pagesize=A4)
    width, height = A4
    y = height - 54

    pdf.setFont("Helvetica-Bold", 18)
    pdf.drawString(54, y, "Nathan Sweets - Customer Order")
    y -= 34

    pdf.setFont("Helvetica", 11)
    pdf.drawString(54, y, f"Order ID: {order.id}")
    y -= 18
    pdf.drawString(54, y, f"Customer Name: {order.customer_name}")
    y -= 18
    pdf.drawString(54, y, f"Phone: {order.customer_phone or '-'}")
    y -= 18
    pdf.drawString(54, y, f"Created: {order.created_at:%Y-%m-%d %H:%M}")
    y -= 24

    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(54, y, "Delivery Location")
    y -= 18
    pdf.setFont("Helvetica", 11)
    y = draw_wrapped_text(pdf, order.delivery_location, 54, y)
    y -= 12

    if order.notes:
        pdf.setFont("Helvetica-Bold", 12)
        pdf.drawString(54, y, "Notes")
        y -= 18
        pdf.setFont("Helvetica", 11)
        y = draw_wrapped_text(pdf, order.notes, 54, y)
        y -= 12

    pdf.setFont("Helvetica-Bold", 12)
    pdf.drawString(54, y, "Items")
    y -= 22
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(54, y, "Product")
    pdf.drawString(260, y, "Category")
    pdf.drawString(360, y, "Price")
    pdf.drawRightString(width - 54, y, "Qty")
    y -= 16
    pdf.line(54, y, width - 54, y)
    y -= 18

    pdf.setFont("Helvetica", 10)
    for item in order.items.all():
        if y < 70:
            pdf.showPage()
            y = height - 54
            pdf.setFont("Helvetica", 10)
        pdf.drawString(54, y, item.product_name[:34])
        pdf.drawString(260, y, item.category[:16])
        pdf.drawString(360, y, item.price[:22])
        pdf.drawRightString(width - 54, y, str(item.quantity))
        y -= 18

    y -= 12
    pdf.setFont("Helvetica-Bold", 11)
    total_quantity = sum(item.quantity for item in order.items.all())
    pdf.drawString(54, y, f"Total Quantity: {total_quantity}")
    pdf.save()

    order.pdf_file_path = str(pdf_path.relative_to(settings.MEDIA_ROOT)).replace("\\", "/")
    order.save(update_fields=["pdf_file_path"])
    return pdf_path


def send_order_email(order, pdf_path):
    if not settings.EMAIL_IS_CONFIGURED:
        raise RuntimeError("EMAIL_HOST_PASSWORD is not configured.")

    item_lines = "\n".join(
        f"- {item.product_name} x {item.quantity} ({item.price})"
        for item in order.items.all()
    )
    message = EmailMessage(
        subject=f"Nathan Sweets Order #{order.id} - {order.customer_name}",
        body=(
            f"New customer order received.\n\n"
            f"Name: {order.customer_name}\n"
            f"Phone: {order.customer_phone or '-'}\n"
            f"Location: {order.delivery_location}\n"
            f"Notes: {order.notes or '-'}\n\n"
            f"Items:\n{item_lines}\n"
        ),
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[settings.OWNER_EMAIL],
    )
    message.attach_file(pdf_path)
    message.send(fail_silently=False)
    order.email_sent = True
    order.save(update_fields=["email_sent"])


def cart_items(request):
    if request.method != "GET":
        return JsonResponse({"error": "Only GET is allowed."}, status=405)

    items = CartItem.objects.all()
    return JsonResponse({"items": [serialize_cart_item(item) for item in items]})


def order_items(request):
    if request.method != "GET":
        return JsonResponse({"error": "Only GET is allowed."}, status=405)

    orders = Order.objects.prefetch_related("items").all()[:50]
    return JsonResponse({"orders": [serialize_order(order) for order in orders]})


@csrf_exempt
def add_cart_item(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST is allowed."}, status=405)

    data = parse_json_body(request)
    product_name = (data.get("product_name") or "").strip()

    if not product_name:
        return JsonResponse({"error": "product_name is required."}, status=400)

    item, created = CartItem.objects.get_or_create(
        product_name=product_name,
        defaults={
            "category": data.get("category") or "Sweets",
            "image": data.get("image") or "",
            "price": data.get("price") or "",
            "description": data.get("description") or "",
            "quantity": 1,
        },
    )

    if not created:
        item.quantity += 1
        item.category = data.get("category") or item.category
        item.image = data.get("image") or item.image
        item.price = data.get("price") or item.price
        item.description = data.get("description") or item.description
        item.save()

    return JsonResponse({"item": serialize_cart_item(item)}, status=201 if created else 200)


@csrf_exempt
def update_cart_item(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST is allowed."}, status=405)

    data = parse_json_body(request)
    product_name = (data.get("product_name") or "").strip()
    delta = int(data.get("delta") or 0)

    if not product_name:
        return JsonResponse({"error": "product_name is required."}, status=400)

    try:
        item = CartItem.objects.get(product_name=product_name)
    except CartItem.DoesNotExist:
        return JsonResponse({"error": "Cart item not found."}, status=404)

    item.quantity += delta
    if item.quantity <= 0:
        item.delete()
        return JsonResponse({"removed": product_name})

    item.save(update_fields=["quantity", "updated_at"])
    return JsonResponse({"item": serialize_cart_item(item)})


@csrf_exempt
def remove_cart_item(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST is allowed."}, status=405)

    data = parse_json_body(request)
    product_name = (data.get("product_name") or "").strip()

    if not product_name:
        return JsonResponse({"error": "product_name is required."}, status=400)

    CartItem.objects.filter(product_name=product_name).delete()
    return JsonResponse({"removed": product_name})


@csrf_exempt
def clear_cart(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST is allowed."}, status=405)

    CartItem.objects.all().delete()
    return JsonResponse({"cleared": True})


@csrf_exempt
def submit_order(request):
    if request.method != "POST":
        return JsonResponse({"error": "Only POST is allowed."}, status=405)

    data = parse_json_body(request)
    customer_name = (data.get("customer_name") or "").strip()
    customer_phone = (data.get("customer_phone") or "").strip()
    delivery_location = (data.get("delivery_location") or "").strip()
    notes = (data.get("notes") or "").strip()
    items = data.get("items") or []

    if not customer_name:
        return JsonResponse({"error": "Customer name is required."}, status=400)
    if not delivery_location:
        return JsonResponse({"error": "Delivery location is required."}, status=400)
    if not items:
        return JsonResponse({"error": "Order items are required."}, status=400)

    order = Order.objects.create(
        customer_name=customer_name,
        customer_phone=customer_phone,
        delivery_location=delivery_location,
        notes=notes,
    )

    for item in items:
        product_name = (item.get("name") or item.get("product_name") or "").strip()
        if not product_name:
            continue
        OrderItem.objects.create(
            order=order,
            product_name=product_name,
            category=item.get("category") or "Sweets",
            price=item.get("price") or "",
            quantity=max(1, int(item.get("quantity") or 1)),
        )

    if not order.items.exists():
        order.delete()
        return JsonResponse({"error": "Order items are required."}, status=400)

    pdf_path = None
    pdf_error = ""
    try:
        pdf_path = build_order_pdf(order)
    except Exception as error:
        pdf_error = str(error)

    email_error = ""
    if pdf_path:
        try:
            send_order_email(order, pdf_path)
        except Exception as error:
            email_error = str(error)
    elif pdf_error:
        email_error = f"PDF failed: {pdf_error}"

    CartItem.objects.all().delete()
    status = 201 if order.email_sent else 202
    return JsonResponse(
        {
            "order": serialize_order(order),
            "email_sent": order.email_sent,
            "email_error": email_error,
            "pdf_error": pdf_error,
        },
        status=status,
    )


def order_pdf(request, order_id):
    try:
        order = Order.objects.get(id=order_id)
    except Order.DoesNotExist as exc:
        raise Http404("Order not found.") from exc

    if not order.pdf_file_path:
        raise Http404("PDF not found.")

    pdf_path = Path(settings.MEDIA_ROOT) / order.pdf_file_path
    if not pdf_path.exists():
        raise Http404("PDF not found.")

    return FileResponse(open(pdf_path, "rb"), as_attachment=True, filename=f"order-{order.id}.pdf")
