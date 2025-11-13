import { useState } from 'react';
import { useRouter } from 'next/router';

export default function AddProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://127.0.0.1:8000/api/products/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': 'Bearer <YOUR_ACCESS_TOKEN>',
      },
      body: JSON.stringify({ name, price }),
    });
    if (res.ok) {
      alert('✅ Product added');
      setName('');
      setPrice('');
    } else {
      const data = await res.json();
      alert('❌ ' + JSON.stringify(data));
    }
  };

  // Styles
  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f4f6f8',
    fontFamily: 'Arial, sans-serif',
  };

  const cardStyle = {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px',
  };

  const inputStyle = {
    width: '100%',
    padding: '8px',
    marginTop: '6px',
    marginBottom: '16px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '16px',
  };

  const buttonStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
  };

  const backBtnStyle = {
    padding: '8px 12px',
    backgroundColor: '#555',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '15px',
  };

  const headingStyle = {
    textAlign: 'center',
    color: '#0070f3',
    marginBottom: '20px',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>Add Product</h2>
        <button style={backBtnStyle} onClick={() => router.push('/')}>
          ← Back
        </button>
        <form onSubmit={submit}>
          <div>
            <label>Product Name</label>
            <input
              type="text"
              style={inputStyle}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label>Price</label>
            <input
              type="number"
              style={inputStyle}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <button type="submit" style={buttonStyle}>
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}
