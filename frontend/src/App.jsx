import React, { useState } from 'react';
import FaceScanner from './components/FaceScanner';

function App() {
  const [qrCode, setQrCode] = useState('');

  const handleScanSuccess = async (phoneNumber) => {
    const res = await fetch('http://localhost:5000/api/payment/qr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber, amount: 100 })
    });
    const data = await res.json();
    setQrCode(data.qr);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Face2Pay</h1>
      <FaceScanner onScanSuccess={handleScanSuccess} />
      {qrCode && <img src={qrCode} alt="PromptPay QR" />}
    </div>
  );
}

export default App;
