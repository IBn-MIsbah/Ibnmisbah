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
      className="py-10 md:py-14 px-4 md:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="hypercard-card-lg">
          <div className="bg-black text-white px-5 py-2.5 flex items-center justify-between">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
              Contact — Leave a Note
            </h2>
            <span className="font-mono text-xs">Direct Inquiry</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-6 md:p-8 border-b-2 lg:border-b-0 lg:border-r-2 border-black hypercard-stipple-light space-y-6">
              <div className="space-y-2">
                <h3 className="font-display text-3xl font-bold tracking-tight">
                  Let&apos;s build something.
                </h3>
                {profile.availabilityText && (
                  <p className="text-sm text-neutral-800 leading-relaxed">
                    {profile.availabilityText}
                  </p>
                )}
              </div>

              <div className="space-y-3 border-t-2 border-black pt-4">
                <div className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-mono text-xs md:text-sm underline underline-offset-4 hover:bg-black hover:text-white px-1"
                  >
                    {profile.email}
                  </a>
                </div>

                {profile.phonePrimary && (
                  <div className="flex items-center gap-3">
                    <Phone className="size-4 shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${profile.phonePrimary.replace(/\s+/g, "")}`}
                      className="font-mono text-xs md:text-sm hover:underline underline-offset-4"
                    >
                      {profile.phonePrimary}
                    </a>
                  </div>
                )}

                {profile.phoneSecondary && (
                  <div className="flex items-center gap-3 pl-7">
                    <a
                      href={`tel:${profile.phoneSecondary.replace(/\s+/g, "")}`}
                      className="font-mono text-xs text-neutral-700 hover:underline underline-offset-4"
                    >
                      {profile.phoneSecondary}
                    </a>
                  </div>
                )}

                {profile.location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="size-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs md:text-sm">
                      {profile.location}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 p-6 md:p-8 bg-white">
              <form className="space-y-5" onSubmit={handleSubmit}>
                {errorMessage && (
                  <div
                    role="alert"
                    className="border-2 border-black bg-[#fafaf7] px-4 py-3 font-mono text-xs text-black"
                  >
                    <strong>Error:</strong> {errorMessage}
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-bold uppercase tracking-wider"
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
                      placeholder="Your name"
                      className="w-full border-2 border-black bg-white px-3 py-2.5 text-sm text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-bold uppercase tracking-wider"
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
                      placeholder="you@example.com"
                      className="w-full border-2 border-black bg-white px-3 py-2.5 text-sm text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project or role..."
                    className="w-full border-2 border-black bg-white px-3 py-2.5 text-sm text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="hypercard-btn-primary w-full py-3 text-sm disabled:opacity-60"
                >
                  {isSending ? (
                    <>
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="size-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
