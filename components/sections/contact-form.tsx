"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const fields = [
  { id: "name", label: "Name", type: "text", required: true, placeholder: "Your name" },
  { id: "restaurant", label: "Restaurant Name", type: "text", required: true, placeholder: "Your venue" },
  { id: "email", label: "Email", type: "email", required: true, placeholder: "you@restaurant.com" },
  { id: "phone", label: "Phone", type: "tel", required: false, placeholder: "+971 …" },
  { id: "tables", label: "No. of Tables", type: "number", required: false, placeholder: "e.g. 24" },
] as const;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend wired up — this is a front-end demo. Hook up to your CRM / email
    // service (e.g. a /api/demo route or a form provider) to actually deliver leads.
    setSubmitted(true);
  }

  return (
    <div className="glass p-8">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <span className="grid h-14 w-14 place-items-center rounded-glass bg-brand text-white">
              <Check size={28} strokeWidth={2.5} />
            </span>
            <h3 className="mt-5 font-heading text-h3 text-fg">Thanks — we&apos;ll be in touch</h3>
            <p className="mt-2 max-w-sm text-fg/65">
              Our team will reach out within one business day to schedule your free PayOn demo.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {fields.map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="mb-1.5 block text-sm font-medium text-fg/80">
                  {f.label}
                  {f.required && <span className="text-brand-400"> *</span>}
                </label>
                <input
                  id={f.id}
                  name={f.id}
                  type={f.type}
                  required={f.required}
                  placeholder={f.placeholder}
                  className="w-full rounded-chip border border-brand/20 bg-brand/5 px-4 py-3 text-fg placeholder:text-fg/35 focus:border-brand/50 focus:outline-none"
                />
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-fg/80">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us about your venue…"
                className="w-full resize-none rounded-chip border border-brand/20 bg-brand/5 px-4 py-3 text-fg placeholder:text-fg/35 focus:border-brand/50 focus:outline-none"
              />
            </div>
            <Button type="submit" className="w-full">
              Book a Free Demo
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
