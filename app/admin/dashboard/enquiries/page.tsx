"use client"

import { useEffect, useState } from "react"
import { Trash2 } from "lucide-react"

type Item = { _id: string; name: string; email: string; phone: string; replyBy: string; message: string; status: string; createdAt: string }
const STATUSES = ["New", "Replied", "Won", "Closed"]

export default function EnquiriesPage() {
  const [items, setItems] = useState<Item[] | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/admin/enquiries")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setItems)
      .catch(() => setError("Enquiries could not be loaded. Refresh the page to try again."))
  }, [])

  const setStatus = async (id: string, status: string) => {
    const r = await fetch("/api/admin/enquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) })
    if (r.ok) setItems((list) => list!.map((x) => (x._id === id ? { ...x, status } : x)))
    else setError("The status was not saved. Please try again.")
  }

  const remove = async (item: Item) => {
    if (!confirm(`Delete the enquiry from ${item.name}? This can't be undone.`)) return
    const r = await fetch(`/api/admin/enquiries?id=${item._id}`, { method: "DELETE" })
    if (r.ok) setItems((list) => list!.filter((x) => x._id !== item._id))
    else setError("It was not deleted. Please try again.")
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Enquiries</h1>
        <p className="text-[#7d8590] text-sm mt-1">Messages from the Portalstride contact form.</p>
      </div>
      {error && <p role="alert" className="text-[#ff7b72]">{error}</p>}
      {!items && !error && <p className="text-[#7d8590]">Loading...</p>}
      {items?.length === 0 && <p className="text-[#7d8590]">No enquiries yet. New ones will appear here.</p>}
      {items?.map((x) => (
        <article key={x._id} className="rounded-lg border border-[#30363d] bg-[#161b22] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-white font-semibold">{x.name}</h2>
              <p className="text-sm text-[#7d8590]">{new Date(x.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}. Reply by {x.replyBy}.</p>
            </div>
            <div className="flex items-center gap-2">
              <select aria-label={`Status of ${x.name}`} value={x.status} onChange={(e) => setStatus(x._id, e.target.value)} className="rounded-md border border-[#30363d] bg-[#0d1117] px-2 py-1.5 text-sm text-white">
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <button type="button" onClick={() => remove(x)} aria-label={`Delete enquiry from ${x.name}`} className="p-2 text-[#7d8590] hover:text-[#ff7b72]"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
          <p className="whitespace-pre-wrap break-words text-[#c9d1d9]">{x.message}</p>
          <p className="flex flex-wrap gap-4 text-sm">
            <a className="text-[#58a6ff] hover:underline" href={`mailto:${encodeURIComponent(x.email)}?subject=${encodeURIComponent("Your message to Portalstride")}`}>{x.email}</a>
            {x.phone && <a className="text-[#58a6ff] hover:underline" href={`https://wa.me/${x.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">WhatsApp {x.phone}</a>}
          </p>
        </article>
      ))}
    </div>
  )
}
