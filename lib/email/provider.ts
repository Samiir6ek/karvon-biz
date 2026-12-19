/**
 * Email sending is intentionally not wired up yet — subscribers are only
 * collected and stored. When ready, implement this interface (e.g. with
 * Resend) and call it from /api/subscribe (welcome email) and wherever
 * lesson/video announcements get sent.
 *
 * TODO: implement with an actual provider, e.g.:
 *   import { Resend } from "resend";
 *   const resend = new Resend(process.env.RESEND_API_KEY);
 *   export const emailProvider: EmailProvider = {
 *     send: ({ to, subject, html }) =>
 *       resend.emails.send({ from: "Karvon <hello@karvon-biz.uz>", to, subject, html })
 *         .then(() => {}),
 *   };
 */
export type EmailMessage = {
  to: string;
  subject: string;
  html: string;
};

export type EmailProvider = {
  send(message: EmailMessage): Promise<void>;
};
