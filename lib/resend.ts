import { Resend } from "resend";

let _resend: Resend | null = null;

function getResend(): Resend {
  if (!_resend) {
    const key = process.env.RESEND_API_KEY;
    if (!key) {
      throw new Error("RESEND_API_KEY is not set");
    }
    _resend = new Resend(key);
  }
  return _resend;
}

const FROM = process.env.EMAIL_FROM ?? "mylinqs <hello@mylinqs.ng>";

const BASE_STYLE = `
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  line-height: 1.6;
  color: #1a1a1a;
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
`;

const HEADER_STYLE = `
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 24px;
  color: #000;
`;

const FOOTER_STYLE = `
  font-size: 12px;
  color: #666;
  margin-top: 40px;
  border-top: 1px solid #eee;
  padding-top: 20px;
`;

export async function sendWelcomeEmail(params: { to: string; username: string }) {
  return getResend().emails.send({
    from: FROM,
    to: params.to,
    subject: "Welcome to mylinqs! 🚀",
    html: `
      <div style="${BASE_STYLE}">
        <h1 style="${HEADER_STYLE}">Welcome to mylinqs, @${params.username}!</h1>
        <p>We're excited to have you on board. You've just taken the first step toward building your digital empire.</p>
        <p>Your profile is now live at: <a href="https://mylinqs.ng/${params.username}">mylinqs.ng/${params.username}</a></p>
        <p>Next steps:</p>
        <ul>
          <li>Add your first few links to your dashboard.</li>
          <li>Customize your page appearance to match your brand.</li>
          <li>Share your link in your social media bios.</li>
        </ul>
        <div style="${FOOTER_STYLE}">
          &copy; ${new Date().getFullYear()} mylinqs.ng
        </div>
      </div>
    `,
  });
}

export async function sendReceiptEmail(params: {
  to: string;
  plan: string;
  amountNaira: number;
  reference: string;
}) {
  return getResend().emails.send({
    from: FROM,
    to: params.to,
    subject: `Receipt for your mylinqs ${params.plan} subscription`,
    html: `
      <div style="${BASE_STYLE}">
        <h1 style="${HEADER_STYLE}">Payment Receipt</h1>
        <p>Thank you for your payment! Your subscription to <strong>mylinqs ${params.plan}</strong> is now active.</p>
        <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 24px 0;">
          <p style="margin: 0 0 10px 0;"><strong>Amount Paid:</strong> ₦${params.amountNaira.toLocaleString("en-NG")}</p>
          <p style="margin: 0;"><strong>Reference:</strong> ${params.reference}</p>
        </div>
        <p>You can view and manage your subscription details anytime from your dashboard billing page.</p>
        <div style="${FOOTER_STYLE}">
          &copy; ${new Date().getFullYear()} mylinqs.ng
        </div>
      </div>
    `,
  });
}

export async function sendCancellationEmail(params: { to: string }) {
  return getResend().emails.send({
    from: FROM,
    to: params.to,
    subject: "Your mylinqs subscription has been cancelled",
    html: `
      <div style="${BASE_STYLE}">
        <h1 style="${HEADER_STYLE}">Subscription Cancelled</h1>
        <p>This is to confirm that your mylinqs Pro subscription has been cancelled.</p>
        <p>Your profile has been downgraded to the Free plan. You will still have access to your basic links, but Pro features (like advanced analytics and custom themes) will no longer be active.</p>
        <p>We're sorry to see you go! If you change your mind, you can always upgrade again from your dashboard.</p>
        <div style="${FOOTER_STYLE}">
          &copy; ${new Date().getFullYear()} mylinqs.ng
        </div>
      </div>
    `,
  });
}

export async function sendPaymentFailedEmail(params: {
  to: string;
  reason: string;
}) {
  return getResend().emails.send({
    from: FROM,
    to: params.to,
    subject: "Action Required: Your mylinqs payment failed",
    html: `
      <div style="${BASE_STYLE}">
        <h1 style="${HEADER_STYLE}">Payment Failed</h1>
        <p>We tried to charge your card for your mylinqs subscription, but the transaction was unsuccessful.</p>
        <p><strong>Reason:</strong> ${params.reason}</p>
        <p>To keep your Pro features active, please update your payment method or retry the payment from your billing dashboard.</p>
        <div style="${FOOTER_STYLE}">
          &copy; ${new Date().getFullYear()} mylinqs.ng
        </div>
      </div>
    `,
  });
}
