import "server-only";
import { Resend } from "resend";

interface EmailRequest {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: `${process.env.RESEND_FROM_EMAIL}`,
    to,
    subject,
    html,
  });

  if (error) {
    throw new Error(`Failed to send email: ${error.message}`);
  }

  return data;
}

export async function sendLowBalanceAlert(remainMoney: number | null) {
  if (remainMoney === null || !Number.isFinite(remainMoney) || remainMoney >= Number(process.env.LIMIT_REMAINING)) {
    return;
  }

  const formattedBalance = remainMoney.toFixed(2);
  await sendEmail({
    to: `${process.env.ALERT_EMAIL}`,
    subject: "余额不足提醒",
    html: `<p>当前余额为 ¥${formattedBalance}，已低于 ¥${Number(process.env.LIMIT_REMAINING).toFixed(2)}，请及时充值。</p>`,
  });
}