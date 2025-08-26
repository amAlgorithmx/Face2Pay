import React from 'react';

// Simulated face scan success — in real version, use face-api.js or MediaPipe
function FaceScanner({ onScanSuccess }) {
  const simulateFaceScan = () => {
    const testPhone = '0812345678'; // Replace with detected user's phone
    onScanSuccess(testPhone);
  };

  return (
    <div>
      <button onClick={simulateFaceScan}>Simulate Face Scan</button>
    </div>
  );
}

export default FaceScanner;
