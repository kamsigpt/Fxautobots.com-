export const welcomeEmail = (name) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #000; color: #fff; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%); padding: 30px; text-align: center; border-radius: 10px; }
    .content { background: #1a1a1a; padding: 30px; margin-top: 20px; border-radius: 10px; }
    .button { display: inline-block; background: #FCD34D; color: #000; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px; }
    h1 { color: #000; margin: 0; }
    p { line-height: 1.6; color: #d1d5db; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Welcome to FxAutoBots!</h1>
    </div>
    <div class="content">
      <p>Hi ${name},</p>
      <p>Thank you for joining FxAutoBots! We're excited to have you on board.</p>
      <p>You now have access to our premium automated forex trading solutions. Start exploring our bots and take advantage of our free 7-day trial!</p>
      <p><strong>What's Next?</strong></p>
      <ul>
        <li>Browse our collection of trading bots</li>
        <li>Activate your free trial</li>
        <li>Configure your trading strategies</li>
        <li>Start automated trading!</li>
      </ul>
      <center>
        <a href="${process.env.FRONTEND_URL}/bots" class="button">Browse Bots</a>
      </center>
      <p style="margin-top: 30px; font-size: 12px; color: #6b7280;">
        If you have any questions, feel free to reach out to our support team.
      </p>
    </div>
  </div>
</body>
</html>
`;

export const orderConfirmationEmail = (name, order) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #000; color: #fff; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%); padding: 30px; text-align: center; border-radius: 10px; }
    .content { background: #1a1a1a; padding: 30px; margin-top: 20px; border-radius: 10px; }
    .order-item { background: #262626; padding: 15px; margin: 10px 0; border-radius: 5px; }
    .total { font-size: 24px; font-weight: bold; color: #FCD34D; margin-top: 20px; }
    h1 { color: #000; margin: 0; }
    p { line-height: 1.6; color: #d1d5db; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Order Confirmed!</h1>
    </div>
    <div class="content">
      <p>Hi ${name},</p>
      <p>Thank you for your purchase! Your order has been confirmed and is ready for download.</p>
      <p><strong>Order #${order._id.toString().slice(-8)}</strong></p>
      ${order.items.map(item => `
        <div class="order-item">
          <strong>${item.bot.name}</strong><br>
          <span style="color: #9ca3af;">${item.bot.description}</span><br>
          <span style="color: #FCD34D;">$${item.price}</span>
        </div>
      `).join('')}
      <div class="total">Total: $${order.totalAmount.toFixed(2)}</div>
      <p style="margin-top: 30px;">You can download your bots from your dashboard anytime.</p>
    </div>
  </div>
</body>
</html>
`;

export const trialActivationEmail = (name, expiresAt) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #000; color: #fff; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%); padding: 30px; text-align: center; border-radius: 10px; }
    .content { background: #1a1a1a; padding: 30px; margin-top: 20px; border-radius: 10px; }
    .highlight { background: #FCD34D; color: #000; padding: 20px; border-radius: 5px; text-align: center; font-size: 18px; font-weight: bold; margin: 20px 0; }
    h1 { color: #000; margin: 0; }
    p { line-height: 1.6; color: #d1d5db; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎉 Trial Activated!</h1>
    </div>
    <div class="content">
      <p>Hi ${name},</p>
      <p>Great news! Your free 7-day trial has been activated.</p>
      <div class="highlight">
        Trial expires on: ${new Date(expiresAt).toLocaleDateString()}
      </div>
      <p>You now have full access to our trial trading bot. Download it from your dashboard and start trading!</p>
      <p><strong>Make the most of your trial:</strong></p>
      <ul>
        <li>Test different trading strategies</li>
        <li>Monitor bot performance</li>
        <li>Adjust risk settings</li>
        <li>Review analytics</li>
      </ul>
    </div>
  </div>
</body>
</html>
`;

export const trialExpiringEmail = (name, daysLeft) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background: #000; color: #fff; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #F59E0B 0%, #DC2626 100%); padding: 30px; text-align: center; border-radius: 10px; }
    .content { background: #1a1a1a; padding: 30px; margin-top: 20px; border-radius: 10px; }
    .button { display: inline-block; background: #FCD34D; color: #000; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px; }
    h1 { color: #fff; margin: 0; }
    p { line-height: 1.6; color: #d1d5db; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>⏰ Trial Ending Soon</h1>
    </div>
    <div class="content">
      <p>Hi ${name},</p>
      <p>Your free trial is ending in <strong>${daysLeft} days</strong>.</p>
      <p>Don't lose access to automated trading! Upgrade now to continue using our premium bots.</p>
      <center>
        <a href="${process.env.FRONTEND_URL}/bots" class="button">View Premium Bots</a>
      </center>
    </div>
  </div>
</body>
</html>
`;