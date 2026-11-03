"use client";

import { useState } from "react";
import { button, layout, typography } from "@/styles/theme";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function ContactPage() {
  const [message, setMessage] = useState("");

  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <section className={layout.section}>
        <div
          className={`${layout.containerWide} grid gap-10 lg:grid-cols-[1fr_460px]`}
        >
          <div>
            <p className={typography.label}>Get in touch</p>

            <h1 className="mt-6 text-6xl font-extrabold tracking-tight text-foreground md:text-8xl">
              Contact!
            </h1>

            <p className={`mt-8 max-w-2xl ${typography.bodyLarge}`}>
              Feel free to reach out if you want to build something together,
              have a question, or just want to connect.
            </p>

            <div className="mt-10 space-y-5 font-mono text-sm">
              <a
                href="mailto:han.ldg25@gmail.com"
                className="block text-foreground underline underline-offset-4"
              >
                han.ldg25@gmail.com
              </a>

              <a
                href="https://github.com/hanle25"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-muted hover:text-foreground"
              >
                GitHub profile
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-muted hover:text-foreground"
              >
                Resume
              </a>
            </div>
          </div>

          <div className="border border-border bg-card p-6">
            <form
              action="https://formspree.io/f/xkoadydo"
              method="POST"
              className="space-y-5"
            >

              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light">
                  Name
                </label>

                <input
                  name="name"
                  required
                  placeholder="Your name"
                  className="mt-2 w-full border border-border bg-background px-4 py-3 text-foreground outline-none placeholder:text-muted-light focus:border-foreground"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light">
                  Email Address
                </label>

                <input
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="mt-2 w-full border border-border bg-background px-4 py-3 text-foreground outline-none placeholder:text-muted-light focus:border-foreground"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-light">
                  Message
                </label>

                <textarea
                  name="message"
                  required
                  maxLength={2000}
                  rows={8}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Write your message..."
                  className="mt-2 w-full resize-none border border-border bg-background px-4 py-3 text-foreground outline-none placeholder:text-muted-light focus:border-foreground"
                />

                <p className="mt-2 text-right font-mono text-[11px] text-muted-light">
                  {message.length}/2000
                </p>
              </div>

              <button type="submit" className={`w-full ${button.primary}`}>
                Send Message
              </button>

              <p className="text-center text-sm text-muted">
                Message received. I&apos;ll get back to you as soon as possible.
              </p>
            </form>
          </div>
        </div>
      </section>

      <Footer className="mt-auto" />
    </main>
  );
}
