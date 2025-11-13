ERP Billing System Mock (Django 5.x + DRF + SimpleJWT, Next.js)
=================================================================

Structure:
- backend/    -> Django project (erp_project) and app (billing)
- frontend/   -> Next.js app (pages: /, /invoices, /add-product)

Quick start:

1) Backend
   cd backend
   # create virtualenv, activate it
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py createsuperuser
   python manage.py runserver 8000

2) Frontend
   cd frontend
   npm install
   npm run dev
   # open http://localhost:3000

Default behavior:
- DRF endpoints require authentication to POST/PUT/DELETE (read is allowed).
- Obtain token: POST /api/token/ with {"username": "<admin>", "password": "<pass>"}.
- Set header Authorization: Bearer <access_token> for protected requests.

Notes:
- This is a lightweight mock designed for quick practice in a machine-test setting.
- Adjust settings.py or CORS if you want to allow frontend requests from a different host.
