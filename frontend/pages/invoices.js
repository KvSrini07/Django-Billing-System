import { useEffect, useState } from 'react';

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/invoices/', {
      headers: { 
        // 'Authorization': 'Bearer <YOUR_ACCESS_TOKEN>'
       }
    })
      .then((r) => r.json())
      .then(setInvoices)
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
    padding: '8px 12px',
    backgroundColor: '#555',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '20px',
  };

  const downloadBtnStyle = {
    padding: '6px 12px',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  };

  const downloadInvoice = (id) => {
    fetch(`http://127.0.0.1:8000/api/invoices/${id}/download/`, {
      headers: {  }
    })
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `invoice_${id}.pdf`; // adjust file extension if needed
        document.body.appendChild(a);
        a.click();
        a.remove();
      })
      .catch(console.error);
  };

  return (
    <div style={containerStyle}>
      <button style={backBtnStyle} onClick={() => window.history.back()}>
        ← Back
      </button>
      <h2 style={{ color: '#0070f3', marginBottom: '20px' }}>Invoices</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={{ ...thTdStyle, ...headerStyle }}>ID</th>
            <th style={{ ...thTdStyle, ...headerStyle }}>Customer</th>
            <th style={{ ...thTdStyle, ...headerStyle }}>Date</th>
            <th style={{ ...thTdStyle, ...headerStyle }}>Total</th>
            <th style={{ ...thTdStyle, ...headerStyle }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {invoices.length ? (
            invoices.map((inv) => (
              <tr key={inv.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={thTdStyle}>{inv.id}</td>
                <td style={thTdStyle}>{inv.customer_detail ? inv.customer_detail.name : inv.customer}</td>
                <td style={thTdStyle}>{inv.date}</td>
                <td style={{ ...thTdStyle, color: '#00b37e', fontWeight: 'bold' }}>₹{inv.total}</td>
                <td style={thTdStyle}>
                  <button style={downloadBtnStyle} onClick={() => downloadInvoice(inv.id)}>
                    ⬇️ Download
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
                No invoices found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
