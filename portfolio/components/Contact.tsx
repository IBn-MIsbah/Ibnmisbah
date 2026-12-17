"use client";

import { useState } from "react";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import type { PublicProfile } from "@/lib/portfolio-types";

interface ContactSectionProps {
  innerRef: (node?: Element | null) => void;
  profile: PublicProfile;
}

const ContactSection = ({ innerRef, profile }: ContactSectionProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setIsSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          message?: string;
        };
        throw new Error(data.message || "Failed to send message.");
      }

      toast.success("Message sent. Thanks for reaching out!");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "Failed to send message.";
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      ref={innerRef}
      id="contact"
      className="py-28 bg-[#0a0a0a] px-6 md:px-12 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Let&apos;s Build <br /> Something.
            </h2>
            {profile.availabilityText && (
              <p className="text-neutral-300 text-lg mb-10">
                {profile.availabilityText}
              </p>
            )}

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-white/5 rounded-lg text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-neutral-400 font-mono">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-xl text-white font-medium hover:text-blue-400 transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              {(profile.phonePrimary || profile.phoneSecondary) && (
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-white/5 rounded-lg text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Phone size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-neutral-400 font-mono">
                      Phone
                    </p>
                    {profile.phonePrimary && (
                      <a
                        href={`tel:${profile.phonePrimary.replace(/\s+/g, "")}`}
                        className="block text-xl text-white font-medium hover:text-blue-400 transition-colors"
                      >
                        {profile.phonePrimary}
                      </a>
                    )}
                    {profile.phoneSecondary && (
                      <a
                        href={`tel:${profile.phoneSecondary.replace(/\s+/g, "")}`}
                        className="block text-sm text-neutral-400 font-medium hover:text-white transition-colors mt-0.5"
                      >
                        {profile.phoneSecondary}
                      </a>
                    )}
                  </div>
                </div>
              )}

              {profile.location && (
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 rounded-lg text-blue-400">
                    <MapPin size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-neutral-400 font-mono">
                      Location
                    </p>
                    <p className="text-lg text-white font-medium">
                      {profile.location}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                  {errorMessage}
                </div>
              )}

              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                aria-hidden="true"
                autoComplete="off"
                className="sr-only"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] uppercase font-mono text-neutral-400 ml-1"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:border-blue-500 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] uppercase font-mono text-neutral-400 ml-1"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:border-blue-500 transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] uppercase font-mono text-neutral-400 ml-1"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:border-blue-500 transition-all resize-y"
                  placeholder="Tell me about your project or role..."
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 group"
              >
                {isSending ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                    SENDING...
                  </>
                ) : (
                  <>
                    SEND MESSAGE
                    <Send
                      size={18}
                      aria-hidden="true"
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
