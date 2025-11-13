import Link from 'next/link';

export default function Home() {
  // Styles
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(to bottom, #ebf8ff, #ffffff)',
    color: '#1f2937',
    fontFamily: 'Arial, sans-serif',
  };

  const cardStyle = {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '20px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '380px',
    textAlign: 'center',
  };

  const headingStyle = {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#2563eb', // blue-600
    marginBottom: '20px',
  };

  const linkStyleBase = {
    display: 'block',
    padding: '10px 0',
    borderRadius: '12px',
    fontWeight: 'bold',
    color: 'white',
    textDecoration: 'none',
    marginBottom: '12px',
    cursor: 'pointer',
    transition: 'background 0.3s',
  };

  const linkStyles = {
    invoices: { ...linkStyleBase, backgroundColor: '#3b82f6' }, // blue-500
    addProduct: { ...linkStyleBase, backgroundColor: '#10b981' }, // green-500
    viewProducts: { ...linkStyleBase, backgroundColor: '#8b5cf6' }, // purple-500
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={headingStyle}>Simple ERP Billing</h1>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>
            <Link href="/invoices" style={linkStyles.invoices}>
              📄 View Invoices
            </Link>
          </li>
          <li>
            <Link href="/add-product" style={linkStyles.addProduct}>
              ➕ Add Product
            </Link>
          </li>
          <li>
            <Link href="/view-products" style={linkStyles.viewProducts}>
              🛍️ View Products
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
