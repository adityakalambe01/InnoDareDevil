import "server-only";

export interface InquiryNotificationPayload {
  inquiryId: string;
  fullName: string;
  email: string;
  projectType: string;
  source: string;
  ndaRequested: boolean;
}

/**
 * Configurable inquiry notification adapter.
 * Uses RESEND_API_KEY + INQUIRY_NOTIFY_EMAIL or INQUIRY_WEBHOOK_URL when configured;
 * no-ops gracefully in local/unconfigured environments.
 */
export async function sendInquiryNotification(payload: InquiryNotificationPayload): Promise<void> {
  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.warn("Inquiry webhook notification failed:", error instanceof Error ? error.message : "unknown");
    }
    return;
  }

  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.INQUIRY_NOTIFY_EMAIL;
  if (resendKey && notifyTo) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.INQUIRY_FROM_EMAIL || "notifications@innodaredevil.com",
          to: [notifyTo],
          subject: `New ${payload.projectType} inquiry from ${payload.fullName}`,
          text: `Source: ${payload.source}\nNDA Requested: ${payload.ndaRequested ? "Yes" : "No"}\nEmail: ${payload.email}\nInquiry ID: ${payload.inquiryId}`,
        }),
      });
    } catch (error) {
      console.warn("Inquiry email notification failed:", error instanceof Error ? error.message : "unknown");
    }
  }
}
