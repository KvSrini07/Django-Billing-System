from rest_framework import viewsets, permissions
from .models import Customer, Product, Invoice, InvoiceItem
from .serializers import CustomerSerializer, ProductSerializer, InvoiceSerializer, InvoiceItemSerializer
from rest_framework.decorators import action
from rest_framework.response import Response
from io import BytesIO
from django.http import HttpResponse
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os
from django.conf import settings

class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    # permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    permission_classes = [permissions.AllowAny]

class InvoiceViewSet(viewsets.ModelViewSet):
    queryset = Invoice.objects.all().order_by('-date')
    serializer_class = InvoiceSerializer
    permission_classes = [permissions.AllowAny]

    @action(detail=True, methods=['get'])
    def download(self, request, pk=None):
        try:
            invoice = self.get_object()
        except Invoice.DoesNotExist:
            return Response({"detail": "Invoice not found"}, status=404)

        # ✅ Font registration (ensure ₹ symbol renders)
        font_dir = os.path.join(settings.BASE_DIR, "fonts", "Noto_Sans", "static")
        regular_font = os.path.join(font_dir, "NotoSans-Regular.ttf")
        bold_font = os.path.join(font_dir, "NotoSans-Bold.ttf")

        if os.path.exists(regular_font):
            pdfmetrics.registerFont(TTFont('NotoSans', regular_font))
        if os.path.exists(bold_font):
            pdfmetrics.registerFont(TTFont('NotoSans-Bold', bold_font))

        # ✅ Create PDF
        buffer = BytesIO()
        p = canvas.Canvas(buffer)

        p.setFont("NotoSans-Bold", 16)
        p.drawString(200, 800, f"Invoice #{invoice.id}")

        p.setFont("NotoSans", 12)
        p.drawString(50, 750, f"Customer: {getattr(invoice.customer, 'name', invoice.customer)}")
        p.drawString(50, 730, f"Date: {invoice.date}")
        p.drawString(50, 710, f"Total: ₹{invoice.total}")

        # ✅ Invoice items
        items = InvoiceItem.objects.filter(invoice=invoice)
        y = 680
        p.setFont("NotoSans-Bold", 12)
        p.drawString(50, y, "Products")
        p.drawString(250, y, "Qty")
        p.drawString(450, y, "Subtotal")

        y -= 20
        p.setFont("NotoSans", 12)
        for item in items:
            p.drawString(50, y, str(item.product.name))
            p.drawString(250, y, str(item.quantity))
            p.drawString(450, y, f"₹{item.subtotal}")
            y -= 20

        p.showPage()
        p.save()

        buffer.seek(0)
        response = HttpResponse(buffer, content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="{invoice.customer}_invoice.pdf"'
        return response


class InvoiceItemViewSet(viewsets.ModelViewSet):
    queryset = InvoiceItem.objects.all()
    serializer_class = InvoiceItemSerializer
    permission_classes = [permissions.AllowAny]
