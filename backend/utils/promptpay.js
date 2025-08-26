const promptpay = require('promptpay-qr');

exports.generatePromptPayPayload = (phoneNumber, amount) => {
  return promptpay.generatePayload(phoneNumber, { amount });
};
