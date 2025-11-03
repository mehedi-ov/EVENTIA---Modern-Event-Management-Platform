import QRCode from 'qrcode';

export const generateTicketQRCode = async (ticketId, eventTitle) => {
  try {
    const ticketData = JSON.stringify({
      ticketId,
      eventTitle,
      issuedAt: new Date().toISOString()
    });

    const qrCode = await QRCode.toDataURL(ticketData, {
      width: 200,
      margin: 2,
      color: {
        dark: '#C9A36E',
        light: '#0C0C12'
      }
    });

    return qrCode;
  } catch (error) {
    console.error('Error generating QR code:', error);
    throw error;
  }
};