"use client";

import React, { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage("Please fill in all required fields.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      // Simulate API submit delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Success feedback
      setStatus("success");
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 }
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      setErrorMessage("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="border border-border p-8 md:p-12 text-center space-y-4 bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center min-h-[350px]">
        <CheckCircle className="h-12 w-12 text-zinc-600 dark:text-zinc-400 mb-2" />
        <h3 className="font-serif text-2xl font-light text-foreground">Message Dispatched</h3>
        <p className="text-sm font-light text-muted-foreground max-w-sm leading-relaxed">
          Thank you for reaching out. We will review your inquiry and connect with you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 px-6 py-2.5 text-xs tracking-wider uppercase border border-foreground hover:bg-foreground hover:text-background transition-all duration-300 font-light"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errorMessage && (
        <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-xs tracking-wide">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-xs uppercase tracking-widest text-muted-foreground font-light">
            Name *
          </label>
          <input
            id="name"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            disabled={status === "submitting"}
            className="w-full bg-transparent border-b border-border/80 focus:border-foreground py-3 text-sm outline-none transition-colors duration-300 font-light"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-xs uppercase tracking-widest text-muted-foreground font-light">
            Email *
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            disabled={status === "submitting"}
            className="w-full bg-transparent border-b border-border/80 focus:border-foreground py-3 text-sm outline-none transition-colors duration-300 font-light"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="subject" className="text-xs uppercase tracking-widest text-muted-foreground font-light">
          Subject
        </label>
        <input
          id="subject"
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Project Inquiry"
          disabled={status === "submitting"}
          className="w-full bg-transparent border-b border-border/80 focus:border-foreground py-3 text-sm outline-none transition-colors duration-300 font-light"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-xs uppercase tracking-widest text-muted-foreground font-light">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project..."
          disabled={status === "submitting"}
          className="w-full bg-transparent border-b border-border/80 focus:border-foreground py-3 text-sm outline-none resize-none transition-colors duration-300 font-light"
        />
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full inline-flex items-center justify-center space-x-3 bg-foreground text-background py-3.5 text-sm tracking-[0.2em] uppercase font-light hover:bg-muted-foreground transition-all duration-300 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          <span>{status === "submitting" ? "Sending..." : "Submit Inquiry"}</span>
        </button>
      </div>
    </form>
  );
}
