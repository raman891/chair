"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Breadcrumb */}
        <div className="section-padding py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span>›</span>
            <span className="text-foreground">Contact</span>
          </div>
        </div>

        {/* Form Section */}
        <section className="section-padding py-10 max-w-2xl mx-auto">
          <h1 className="text-4xl mb-4">Contact Us</h1>

          <p className="text-muted-foreground mb-10">
            If you have any questions feel free to contact us, we promise to get
            back to you as quickly as we can.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">
                Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Name"
                className="w-full border px-4 py-3 text-sm bg-background focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">
                E-mail<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="E-mail"
                className="w-full border px-4 py-3 text-sm bg-background focus:outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">
                Phone number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                placeholder="Phone number"
                className="w-full border px-4 py-3 text-sm bg-background focus:outline-none"
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">
                Message<span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Message"
                className="w-full border px-4 py-3 text-sm bg-background resize-none focus:outline-none"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="bg-black text-white px-10 py-3 text-sm hover:opacity-80 transition"
            >
              Submit
            </button>

            <p className="text-xs text-muted-foreground">
              By clicking on the "Submit" button, I confirm my agreement with the{" "}
              <a href="#privacy" className="underline">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="#terms" className="underline">
                Terms of Use
              </a>
            </p>
          </form>
        </section>

        {/* Big Logo */}
        <section className="section-padding py-20 bg-black">
          <span className="text-[8rem] md:text-[16rem] text-white/10 block text-center">
            shift
          </span>
        </section>
      </main>
    </div>
  );
}