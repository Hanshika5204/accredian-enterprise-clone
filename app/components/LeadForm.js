"use client";

import { useState } from "react";

const INITIAL_STATE = { name: "", email: "", company: "", teamSize: "", message: "" };

export default function LeadForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setForm(INITIAL_STATE);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <h3 className="text-xl font-bold text-green-700">Thank you! 🎉</h3>
        <p className="mt-2 text-sm text-green-700/80">
          Our enterprise team will get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn-secondary mt-6"
          type="button"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1 sm:col-span-1">
        <label htmlFor="name" className="text-sm font-medium text-slate-700">
          Full name
        </label>
        <input
          id="name"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Jane Doe"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="flex flex-col gap-1 sm:col-span-1">
        <label htmlFor="email" className="text-sm font-medium text-slate-700">
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="jane@company.com"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="flex flex-col gap-1 sm:col-span-1">
        <label htmlFor="company" className="text-sm font-medium text-slate-700">
          Company
        </label>
        <input
          id="company"
          name="company"
          required
          value={form.company}
          onChange={handleChange}
          placeholder="Acme Corp"
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <div className="flex flex-col gap-1 sm:col-span-1">
        <label htmlFor="teamSize" className="text-sm font-medium text-slate-700">
          Team size
        </label>
        <select
          id="teamSize"
          name="teamSize"
          value={form.teamSize}
          onChange={handleChange}
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >
          <option value="">Select team size</option>
          <option value="1-10">1-10</option>
          <option value="11-50">11-50</option>
          <option value="51-200">51-200</option>
          <option value="200+">200+</option>
        </select>
      </div>

      <div className="flex flex-col gap-1 sm:col-span-2">
        <label htmlFor="message" className="text-sm font-medium text-slate-700">
          What are you looking to solve?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us a bit about your team's learning goals..."
          className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        />
      </div>

      {status === "error" && (
        <p className="sm:col-span-2 text-sm text-red-600">{errorMsg}</p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "submitting"} className="btn-primary w-full sm:w-auto">
          {status === "submitting" ? "Submitting..." : "Get Expert Guidance"}
        </button>
      </div>
    </form>
  );
}
