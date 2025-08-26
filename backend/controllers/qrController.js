const qrcode = require('qrcode');
const { generatePromptPayPayload } = require('../utils/promptpay');

exports.generateQR = async (req, res) => {
  const { phoneNumber, amount } = req.body;

  try {
    const payload = generatePromptPayPayload(phoneNumber, amount);
    const qr = await qrcode.toDataURL(payload);
    res.json({ qr });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'QR generation failed' });
  }
};
