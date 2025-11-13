import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function ViewProducts() {
  const [products, setProducts] = useState([]);
  const router = useRouter();

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/products/', {
      headers: { 
        // 'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYyOTM1MzE3LCJpYXQiOjE3NjI5MzUwMTcsImp0aSI6IjEwOTI3ZTk1ZWM0ZjQ4YWFhYzkzNGYxNzFhYzgzNDU2IiwidXNlcl9pZCI6IjEifQ.rrZ8ONZIHPq27Yah0-01Sw2mtd8ZMBi94iHNlLMOiAI' 
      }
    })
      .then((r) => r.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  const containerStyle = {
    padding: '30px',
    minHeight: '100vh',
    backgroundColor: '#f4f6f8',
    fontFamily: 'Arial, sans-serif',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  };

  const thTdStyle = {
    padding: '10px',
    borderBottom: '1px solid #ddd',
    textAlign: 'left',
  };

  const headerStyle = {
    backgroundColor: '#0070f3',
    color: 'white',
  };

  const backBtnStyle = {
    marginBottom: '20px',
    padding: '8px 12px',
    backgroundColor: '#555',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  };

  return (
    <div style={containerStyle}>
      <button style={backBtnStyle} onClick={() => router.push('/')}>
        ← Back
      </button>
      <h2 style={{ color: '#0070f3', marginBottom: '20px' }}>Products</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={{ ...thTdStyle, ...headerStyle }}>ID</th>
            <th style={{ ...thTdStyle, ...headerStyle }}>Name</th>
            <th style={{ ...thTdStyle, ...headerStyle }}>Price</th>
          </tr>
        </thead>
        <tbody>
          {products.length ? (
            products.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={thTdStyle}>{p.id}</td>
                <td style={thTdStyle}>{p.name}</td>
                <td style={{ ...thTdStyle, color: '#00b37e', fontWeight: 'bold' }}>₹{p.price}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
