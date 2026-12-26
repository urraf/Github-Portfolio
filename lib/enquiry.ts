/** Rules for the contact form on /portalstride. Used by the browser and the server. */
export const REPLY_BY = ["Email", "WhatsApp", "Video call"] as const
export type Enquiry = { name: string; email: string; phone: string; replyBy: string; message: string }
export type Problems = Partial<Record<keyof Enquiry, string>>

const line = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "")

export function readEnquiry(input: unknown): { enquiry: Enquiry; problems: Problems } {
  const d = (input && typeof input === "object" ? input : {}) as Record<string, unknown>
  const replyBy = line(d.replyBy, 20)
  const enquiry: Enquiry = {
    name: line(d.name, 80),
    email: line(d.email, 160).toLowerCase(),
    phone: line(d.phone, 30),
    replyBy: (REPLY_BY as readonly string[]).includes(replyBy) ? replyBy : "Email",
    message: typeof d.message === "string" ? d.message.trim().slice(0, 3000) : "",
  }
  const problems: Problems = {}
  if (!enquiry.name) problems.name = "Please add your name."
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(enquiry.email)) problems.email = "Please check the email address."
  if (enquiry.replyBy === "WhatsApp" && enquiry.phone.replace(/\D/g, "").length < 8) problems.phone = "Please add your number with the country code."
  if (enquiry.message.length < 10) problems.message = "Please write a sentence or two."
  return { enquiry, problems }
}
