import React from 'react';
import './QRCode.css';
import { formatCurrency } from '../../utils/currency';

interface QRCodeProps {
  dataUrl: string;
  upiId: string;
  amount: number;
  payeeName?: string;
}

const QRCodeDisplay: React.FC<QRCodeProps> = ({ dataUrl, upiId, amount, payeeName = 'KIRAN SANJAY TARATE' }) => {
  return (
    <div className="qr-code-container">
      <div className="qr-code-header">
        <h3>Scan & Pay</h3>
        <p>Powered by Razorpay</p>
      </div>
      <div className="qr-code-wrapper">
        <img src={dataUrl} alt="UPI QR Code" className="qr-code-image" />
      </div>
      <div className="qr-code-info">
        <p className="qr-amount">Amount: {formatCurrency(amount)}</p>
        <p className="qr-payee-name">Pay to: {payeeName}</p>
        <p className="qr-upi-id">{upiId}</p>
        <p className="qr-instruction">Scan with GPay, PhonePe, Paytm or any UPI app</p>
      </div>
      <div className="qr-apps">
        <div className="qr-app-icon">GPay</div>
        <div className="qr-app-icon">PhonePe</div>
        <div className="qr-app-icon">Paytm</div>
      </div>
    </div>
  );
};

export default QRCodeDisplay;

