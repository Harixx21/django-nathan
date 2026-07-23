# Nathan Sweets - Full Stack Sweet Shop Website

Nathan Sweets is a full stack shop website built for a local sweet store in Dindigul. The project combines a polished React storefront with a Django backend so customers can browse sweets and snacks, add items to cart, submit orders, and generate a PDF order copy for the shop owner.

## Portfolio Summary

Built a responsive e-commerce style website for a traditional sweets shop with customer ordering, cart persistence, owner admin controls, PDF order generation, and email-ready order notifications.

Live demo: https://django-nathan-production.up.railway.app/

## Key Features

- Responsive React storefront with Home, About, Menu, Highlights, Offers, Gallery, Contact, Cart, and Admin pages.
- Product menu with category filters, search, price display, product images, and add-to-cart actions.
- Cart workflow with quantity update, item removal, clear cart, order notes, phone number, and delivery location fields.
- Django API integration for saving cart items, updating quantities, clearing cart data, and submitting orders.
- Order management backend using Django models for cart items, orders, and order line items.
- Automatic PDF generation for each submitted order using ReportLab.
- Email notification flow for owner order alerts when SMTP environment variables are configured.
- Owner admin page with passcode access, menu item add/edit/remove controls, and cart/menu summary cards.
- Database table views for checking saved cart and order records from the browser.
- WhatsApp order link and Google Maps location integration for real customer contact flow.
- Production-ready deployment setup with Docker, Railway configuration, static build serving, and health check route.

## Tech Stack

- Frontend: React, CSS, Create React App
- Backend: Django, SQLite, dj-database-url
- PDF: ReportLab
- Deployment: Docker, Railway

## Project Highlights

- Designed a local-business friendly UI with product cards, gallery images, festive offers, reviews, and contact actions.
- Connected frontend cart actions to Django API endpoints so selected products are stored on the backend.
- Created a complete order submission flow that stores customer details, saves order items, creates a downloadable PDF, and clears the cart after checkout.
- Added owner-focused tools for quick menu updates and simple order visibility without needing a separate admin dashboard.

## Run Locally

Install frontend dependencies:

```bash
npm install
```

Build the React app:

```bash
npm run build
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Run Django migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

Open the app at:

```text
http://127.0.0.1:8000/
```

## Useful Routes

- Website: `/`
- Health check: `/health/`
- Cart table: `/cart-table/`
- Order table: `/order-table/`
- Cart API: `/api/cart/`
- Submit order API: `/api/orders/submit/`

## Environment Variables

Email sending is optional. Without SMTP variables, orders are still saved and PDFs are generated.

```text
OWNER_EMAIL=
DEFAULT_FROM_EMAIL=
EMAIL_HOST_USER=
EMAIL_HOST_PASSWORD=
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
SECRET_KEY=
DATABASE_URL=
DEBUG=False
```
