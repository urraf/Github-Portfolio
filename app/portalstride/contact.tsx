"use client"

import { useId, useRef, useState } from "react"
import { REPLY_BY, readEnquiry, type Problems } from "@/lib/enquiry"
import { EMAIL, LINKEDIN, WHATSAPP } from "./projects"
import s from "./portalstride.module.css"

export function Contact() {
  const id = useId()
  const form = useRef<HTMLFormElement>(null)
  const [replyBy, setReplyBy] = useState<string>("Email")
  const [problems, setProblems] = useState<Problems>({})
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle")
  const [failed, setFailed] = useState("")
  const [copied, setCopied] = useState(false)

  const show = (p: Problems) => {
    setProblems(p)
    const first = Object.keys(p)[0]
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus()
  }

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === "sending") return
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const { problems: found } = readEnquiry(data)
    setFailed("")
    show(found)
    if (Object.keys(found).length) return
    setState("sending")
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
      if (r.ok) return setState("sent")
      const answer = await r.json().catch(() => ({}))
      if (answer.problems) show(answer.problems)
      else setFailed(answer.message || "This could not be sent. Please email me instead.")
    } catch {
      setFailed("You seem to be offline. Your message is still here, so try again in a moment.")
    }
    setState("idle")
  }

  const field = (name: "name" | "email" | "phone" | "message", label: string, input: React.ReactNode) => (
    <div className={s.field}>
      <label htmlFor={`${id}${name}`}>{label}</label>
      {input}
      {problems[name] && <p id={`${id}${name}-problem`} className={s.problem}>{problems[name]}</p>}
    </div>
  )
  const props = (name: "name" | "email" | "phone" | "message") => ({ id: `${id}${name}`, name, "aria-invalid": !!problems[name], "aria-describedby": problems[name] ? `${id}${name}-problem` : undefined })

  return (
    <section className={s.start} id="contact" aria-labelledby={`${id}title`}>
      <div>
        <h2 id={`${id}title`}>How do customers reach you today?</h2>
        <p className={s.ask}>Tell me in a sentence or two. I&rsquo;ll reply with what I would change first, and what it would cost.</p>
        <ul className={s.ways}>
          <li>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button type="button" onClick={() => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true), () => {})}>{copied ? "Copied" : "Copy"}</button>
          </li>
          {WHATSAPP && <li><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">Message me on WhatsApp</a></li>}
          <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="/">More about me</a></li>
        </ul>
      </div>

      {state === "sent" ? (
        <div className={s.sent} role="status">
          <h3>Got it. Thank you.</h3>
          <p>Your message is with me, and I&rsquo;ll reply myself.</p>
        </div>
      ) : (
        <form ref={form} className={s.form} onSubmit={send} noValidate>
          {field("name", "Your name", <input {...props("name")} autoComplete="name" maxLength={80} />)}
          {field("email", "Email", <input {...props("email")} type="email" autoComplete="email" maxLength={160} />)}
          <fieldset>
            <legend>How should I reply?</legend>
            {REPLY_BY.map((x) => (
              <label key={x}><input type="radio" name="replyBy" value={x} checked={replyBy === x} onChange={() => setReplyBy(x)} /><span>{x}</span></label>
            ))}
          </fieldset>
          {replyBy === "WhatsApp" && field("phone", "WhatsApp number, with country code", <input {...props("phone")} type="tel" autoComplete="tel" maxLength={30} placeholder="+44 7700 900123" />)}
          {field("message", replyBy === "Video call" ? "What do you need, and which days suit you?" : "What do you need?", <textarea {...props("message")} rows={4} maxLength={3000} />)}
          <div className={s.trap} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          {failed && <p className={s.problem} role="alert">{failed}</p>}
          <button className={s.go} disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send"}</button>
          <p className={s.small}>I use your details only to reply to you.</p>
        </form>
      )}
    </section>
  )
}
