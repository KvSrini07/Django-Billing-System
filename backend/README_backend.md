Backend (Django + DRF + SimpleJWT)
---------------------------------
1. Create and activate a Python 3.14 virtualenv.
   python -m venv .venv
   source .venv/bin/activate   # (Linux / mac)
   .venv\Scripts\activate     # (Windows)

2. Install requirements:
   pip install -r requirements.txt

3. Run migrations and create a superuser:
   python manage.py migrate
   python manage.py createsuperuser

4. Run development server:
   python manage.py runserver 8000

API endpoints (examples):
- /api/customers/
- /api/products/
- /api/invoices/
- /api/items/
- /api/token/   (POST username & password -> returns access & refresh)
- /api/token/refresh/
