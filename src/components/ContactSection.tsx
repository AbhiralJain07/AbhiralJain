"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  RefreshCw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface ContactSectionProps {
  /** Heading tag for the message form title to keep page hierarchy valid. */
  headingAs?: "h2" | "h3";
  className?: string;
}

export default function ContactSection({
  headingAs: HeadingTag = "h3",
  className,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const { email, location, timeZone, github, linkedin } = SITE_CONFIG;

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [timeZone]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sub = subject.trim() || `Inquiry from ${senderName || "Portfolio"}`;
    const bodyContent = `${message.trim()}\n\n—\nFrom: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\nSent via Portfolio Contact Form`;
    navigator.clipboard?.writeText(bodyContent);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(bodyContent)}`;
    setStatus("success");
  };

  return (
    <div
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
        className
      )}
    >
      <div className="lg:col-span-5 space-y-5">
        <div className="contact-card editorial-card p-5 sm:p-8 rounded-[24px] sm:rounded-[26px]">
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#f3f1ec] border border-[#e6e4de] flex items-center justify-center text-[#141414]">
              <Mail size={20} />
            </div>
            <span className="text-[11px] font-medium text-[#8b8a87] uppercase tracking-wider">
              Primary Contact
            </span>
          </div>

          <div className="space-y-1 mb-5 sm:mb-6">
            <div className="text-xs text-[#787773]">Direct email address</div>
            <a
              href={`mailto:${email}`}
              className="text-lg sm:text-2xl font-display font-medium text-[#121212] hover:opacity-70 transition-opacity block break-words"
            >
              {email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex-1 py-2.5 px-4 rounded-full border border-[#e4e2dc] hover:bg-[#f3f1ec] bg-white text-xs font-medium text-[#141414] flex items-center justify-center gap-2 transition-colors"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${email}`}
              className="py-2.5 px-5 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-xs transition-colors inline-flex items-center gap-1.5"
            >
              <span>Open mail</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="contact-card editorial-card p-5 sm:p-8 rounded-[24px] sm:rounded-[26px] space-y-4">
          <div className="text-xs font-medium text-[#787773] uppercase tracking-wider">
            Profiles
          </div>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 sm:p-4 rounded-2xl border border-[#e8e6e0] bg-[#fbfaf7] hover:bg-[#f3f1ec] transition-colors group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <Github size={19} className="text-[#141414]" />
                <ArrowUpRight
                  size={14}
                  className="text-[#8b8a87] group-hover:text-[#141414] transition-colors"
                />
              </div>
              <div>
                <div className="text-[11px] text-[#8b8a87]">Codebase</div>
                <div className="font-display font-medium text-lg text-[#121212]">
                  GitHub
                </div>
              </div>
            </a>

            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 sm:p-4 rounded-2xl border border-[#e8e6e0] bg-[#fbfaf7] hover:bg-[#f3f1ec] transition-colors group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <Linkedin size={19} className="text-[#141414]" />
                <ArrowUpRight
                  size={14}
                  className="text-[#8b8a87] group-hover:text-[#141414] transition-colors"
                />
              </div>
              <div>
                <div className="text-[11px] text-[#8b8a87]">Network</div>
                <div className="font-display font-medium text-lg text-[#121212]">
                  LinkedIn
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="contact-card editorial-card p-5 sm:p-6 rounded-[24px] grid grid-cols-1 min-[360px]:grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[#8b8a87] text-[11px] font-medium uppercase tracking-wider">
              <MapPin size={12} />
              <span>Location</span>
            </div>
            <div className="text-sm font-medium text-[#121212]">{location}</div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[#8b8a87] text-[11px] font-medium uppercase tracking-wider">
              <Clock size={12} />
              <span>Local time</span>
            </div>
            <div className="text-sm font-medium text-[#121212] tabular-nums">
              {currentTime || "UTC+05:30"}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 contact-card">
        <div className="editorial-card rounded-[24px] sm:rounded-[30px] p-5 sm:p-8 md:p-10 space-y-5 sm:space-y-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-[#787773] text-xs font-medium uppercase tracking-wider">
              <MessageSquare size={14} />
              <span>Direct Message</span>
            </div>
            <HeadingTag className="text-3xl sm:text-4xl font-display font-medium tracking-[-0.03em] text-[#121212]">
              Send a <span className="italic font-normal">message.</span>
            </HeadingTag>
            <p className="text-sm text-[#787773] leading-relaxed">
              Opens your default email client with pre-filled details and copies a formatted draft to your clipboard.
            </p>
          </div>

          {status === "success" ? (
            <div className="p-8 rounded-2xl bg-[#f3f1ec] border border-[#e6e4de] text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#141414] text-white flex items-center justify-center mx-auto">
                <Check size={22} />
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-display font-medium text-[#121212]">
                  Email client opened
                </div>
                <p className="text-sm text-[#787773]">
                  A formatted copy of your message is also on your clipboard.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-[#141414] text-white font-medium text-xs hover:bg-[#262626] transition-colors"
              >
                <RefreshCw size={13} />
                <span>Compose another</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name-field"
                    className="block text-xs font-medium text-[#5c5b57]"
                  >
                    Name / Organization *
                  </label>
                  <input
                    id="name-field"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Smith / Studio"
                    required
                    className="w-full px-4 py-3 rounded-2xl bg-[#fbfaf7] border border-[#e6e4de] focus:border-[#141414] text-[#121212] placeholder-[#a8a69e] text-sm outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="email-field"
                    className="block text-xs font-medium text-[#5c5b57]"
                  >
                    Email address *
                  </label>
                  <input
                    id="email-field"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    required
                    className="w-full px-4 py-3 rounded-2xl bg-[#fbfaf7] border border-[#e6e4de] focus:border-[#141414] text-[#121212] placeholder-[#a8a69e] text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="subject-field"
                  className="block text-xs font-medium text-[#5c5b57]"
                >
                  Subject
                </label>
                <input
                  id="subject-field"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Full-Stack / ML Engineering Role"
                  className="w-full px-4 py-3 rounded-2xl bg-[#fbfaf7] border border-[#e6e4de] focus:border-[#141414] text-[#121212] placeholder-[#a8a69e] text-sm outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message-field"
                  className="block text-xs font-medium text-[#5c5b57]"
                >
                  Message *
                </label>
                <textarea
                  id="message-field"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-[#fbfaf7] border border-[#e6e4de] focus:border-[#141414] text-[#121212] placeholder-[#a8a69e] text-sm outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="text-xs text-[#8b8a87] flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#141414]" />
                  <span>Direct inbox link • No third-party tracking</span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-sm shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] transition-colors"
                >
                  <Send size={14} />
                  <span>Send message</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
