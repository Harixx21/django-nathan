import json

from django.http import HttpResponse, JsonResponse
from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt

from .models import CartItem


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


def parse_json_body(request):
    try:
        return json.loads(request.body.decode("utf-8") or "{}")
    except json.JSONDecodeError:
        return {}


def cart_items(request):
    if request.method != "GET":
        return JsonResponse({"error": "Only GET is allowed."}, status=405)

    items = CartItem.objects.all()
    return JsonResponse({"items": [serialize_cart_item(item) for item in items]})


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
