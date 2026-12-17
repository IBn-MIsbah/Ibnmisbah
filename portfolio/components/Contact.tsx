"use client";

import { useState } from "react";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
      className="py-24 md:py-28 bg-muted/20 px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <Badge variant="outline" className="font-mono text-xs uppercase">
                Contact
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Let&apos;s Build Something.
              </h2>
              {profile.availabilityText && (
                <p className="text-muted-foreground text-base md:text-lg">
                  {profile.availabilityText}
                </p>
              )}
            </div>

            <div className="space-y-4">
              <Card className="border-border/80 bg-card p-4">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                    <Mail className="size-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground font-mono">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-base font-medium hover:text-primary transition-colors truncate block"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
              </Card>

              {(profile.phonePrimary || profile.phoneSecondary) && (
                <Card className="border-border/80 bg-card p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                      <Phone className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-muted-foreground font-mono">
                        Phone
                      </p>
                      {profile.phonePrimary && (
                        <a
                          href={`tel:${profile.phonePrimary.replace(/\s+/g, "")}`}
                          className="block text-base font-medium hover:text-primary transition-colors"
                        >
                          {profile.phonePrimary}
                        </a>
                      )}
                      {profile.phoneSecondary && (
                        <a
                          href={`tel:${profile.phoneSecondary.replace(/\s+/g, "")}`}
                          className="block text-sm text-muted-foreground hover:text-foreground transition-colors mt-0.5"
                        >
                          {profile.phoneSecondary}
                        </a>
                      )}
                    </div>
                  </div>
                </Card>
              )}

              {profile.location && (
                <Card className="border-border/80 bg-card p-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                      <MapPin className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-muted-foreground font-mono">
                        Location
                      </p>
                      <p className="text-base font-medium">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>

          <Card className="lg:col-span-7 border-border/80 bg-card shadow-lg">
            <CardHeader>
              <CardTitle>Send a message</CardTitle>
              <CardDescription>
                Messages go directly to my inbox. I respond as soon as
                possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-5" onSubmit={handleSubmit}>
                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      spellCheck={false}
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project or role..."
                    className="resize-y"
                  />
                </div>

                <Button type="submit" disabled={isSending} className="w-full" size="lg">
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
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
