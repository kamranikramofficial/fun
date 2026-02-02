import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function sendCardCreatedEmail(
  senderEmail: string,
  cardLink: string,
  recipientName: string,
  cardType: string
) {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: senderEmail,
    subject: `Your ${cardType} card for ${recipientName} is ready! 🎉`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Arial', sans-serif; background-color: #f5f5f5; padding: 20px; }
          .container { background: white; border-radius: 20px; padding: 40px; max-width: 600px; margin: 0 auto; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
          .header { text-align: center; margin-bottom: 30px; }
          .title { font-size: 32px; color: #FF6B9D; margin-bottom: 10px; }
          .message { font-size: 18px; color: #555; line-height: 1.6; margin-bottom: 30px; }
          .link-box { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 15px; padding: 20px; text-align: center; margin: 30px 0; }
          .link { color: white; text-decoration: none; font-size: 16px; word-break: break-all; }
          .button { display: inline-block; background: linear-gradient(135deg, #FF6B9D 0%, #C779D0 100%); color: white; padding: 15px 40px; border-radius: 30px; text-decoration: none; font-weight: bold; margin: 20px 0; }
          .footer { text-align: center; color: #999; font-size: 14px; margin-top: 40px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="title">🎉 Your Card is Ready!</div>
          </div>
          <div class="message">
            <p>Hi! Your beautiful <strong>${cardType}</strong> card for <strong>${recipientName}</strong> has been created successfully!</p>
            <p>Share this link with ${recipientName}:</p>
          </div>
          <div class="link-box">
            <a href="${cardLink}" class="link">${cardLink}</a>
          </div>
          <div style="text-align: center;">
            <a href="${cardLink}" class="button">View Card</a>
          </div>
          <div class="message">
            <p>📊 <strong>Track Responses:</strong> We'll notify you when ${recipientName} views the card or responds!</p>
            <p>💡 <strong>Tip:</strong> Copy the link above and share it via WhatsApp, email, or social media.</p>
          </div>
          <div class="footer">
            <p>Made with ❤️ by CelebrationCards</p>
            <p>Spread joy and happiness!</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  await transporter.sendMail(mailOptions);
}

export async function sendCardViewedEmail(
  senderEmail: string,
  recipientName: string,
  cardType: string,
  viewCount: number
) {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: senderEmail,
    subject: `${recipientName} viewed your ${cardType} card! 👀`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Arial', sans-serif; background-color: #f5f5f5; padding: 20px; }
          .container { background: white; border-radius: 20px; padding: 40px; max-width: 600px; margin: 0 auto; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
          .emoji { font-size: 64px; text-align: center; margin: 20px 0; }
          .title { font-size: 28px; color: #4ECDC4; text-align: center; margin-bottom: 20px; }
          .message { font-size: 18px; color: #555; line-height: 1.6; text-align: center; }
          .stat { background: linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%); color: white; border-radius: 15px; padding: 20px; text-align: center; margin: 30px 0; font-size: 24px; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="emoji">👀✨</div>
          <div class="title">Great News!</div>
          <div class="message">
            <p><strong>${recipientName}</strong> just viewed your <strong>${cardType}</strong> card!</p>
            <p>Your heartfelt message has been delivered! 💕</p>
          </div>
          <div class="stat">
            Total Views: ${viewCount}
          </div>
        </div>
      </body>
      </html>
    `,
  };

  await transporter.sendMail(mailOptions);
}

export async function sendResponseEmail(
  senderEmail: string,
  recipientName: string,
  cardType: string,
  answer: string
) {
  const isYes = answer === 'yes';
  const emoji = isYes ? '🎉💕' : '💔';
  const title = isYes ? 'They Said YES!' : 'Response Received';
  const message = isYes
    ? `<strong>${recipientName}</strong> said <strong>YES</strong> to your ${cardType}! 🎊`
    : `<strong>${recipientName}</strong> responded to your ${cardType} card.`;

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: senderEmail,
    subject: `${title} - ${recipientName} responded to your ${cardType} card ${emoji}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Arial', sans-serif; background-color: #f5f5f5; padding: 20px; }
          .container { background: white; border-radius: 20px; padding: 40px; max-width: 600px; margin: 0 auto; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
          .emoji { font-size: 64px; text-align: center; margin: 20px 0; }
          .title { font-size: 32px; color: ${isYes ? '#4ECDC4' : '#FF6B9D'}; text-align: center; margin-bottom: 20px; }
          .message { font-size: 20px; color: #555; line-height: 1.6; text-align: center; }
          .answer-box { background: linear-gradient(135deg, ${isYes ? '#4ECDC4' : '#FF6B9D'} 0%, ${isYes ? '#44A08D' : '#C779D0'} 100%); color: white; border-radius: 15px; padding: 30px; text-align: center; margin: 30px 0; font-size: 32px; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="emoji">${emoji}</div>
          <div class="title">${title}</div>
          <div class="message">
            <p>${message}</p>
          </div>
          <div class="answer-box">
            ${answer.toUpperCase()}!
          </div>
          <div class="message">
            <p>${isYes ? 'Congratulations! 🎊 Time to celebrate! 🥳' : 'Thank you for sharing your feelings! 💕'}</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  await transporter.sendMail(mailOptions);
}
