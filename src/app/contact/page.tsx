"use client";

import { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, Send, Globe, Printer } from "lucide-react";

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const emailSubject = encodeURIComponent(
      `[${subject}] Message from ${fullName || "Website Visitor"}`
    );
    const emailBody = encodeURIComponent(
      [
        `Name: ${fullName}`,
        `Email: ${email.trim()}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message.trim(),
      ].join("\n")
    );

    window.location.href = `mailto:borderlesscarefoundation@gmail.com?subject=${emailSubject}&body=${emailBody}`;
  }

  return (
    <div className="min-h-screen bg-[#F9FBF9]">
      {/* Page Header */}
      <div className="border-b-4 border-[#228B22] bg-[#113B1E] px-4 py-20 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Contact <span className="text-[#4CBB17]">Us</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-green-50/90">
          Have a question, want to volunteer, or need to reach Borderless Care Foundation?
          We&apos;d love to hear from you.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Contact Information */}
          <div>
            <span className="mb-3 inline-block rounded-full bg-[#228B22]/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#228B22]">
              Reach Out
            </span>
            <h2 className="mb-6 text-3xl font-bold text-[#113B1E]">Get in Touch</h2>
            <p className="mb-10 text-lg leading-relaxed text-gray-700">
              Borderless Care Foundation is available Monday through Friday, 9am to 5pm.
              We aim to respond to all inquiries within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#228B22]/10 text-[#228B22]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#113B1E]">Our Location</h3>
                  <address className="mt-1 text-base not-italic text-gray-700">
                    Borderless Care Foundation
                    <br />
                    2398 Lenora Church Rd Suite 102
                    <br />
                    Snellville, GA 30078, USA
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#228B22]/10 text-[#228B22]">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#113B1E]">Email Us</h3>
                  <p className="mt-1 text-base text-gray-700">
                    <a
                      href="mailto:borderlesscarefoundation@gmail.com"
                      className="hover:text-[#228B22] hover:underline"
                    >
                      borderlesscarefoundation@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#228B22]/10 text-[#228B22]">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#113B1E]">Call Us</h3>
                  <p className="mt-1 text-base text-gray-700">
                    <a href="tel:678-671-9923" className="hover:text-[#228B22] hover:underline">
                      678-671-9923
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#228B22]/10 text-[#228B22]">
                  <Printer size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#113B1E]">Fax</h3>
                  <p className="mt-1 text-base text-gray-700">(470) 563-1266</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#228B22]/10 text-[#228B22]">
                  <Globe size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#113B1E]">Website</h3>
                  <p className="mt-1 text-base text-gray-700">
                    <a
                      href="https://borderlesscarefoundation.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#228B22] hover:underline"
                    >
                      borderlesscarefoundation.org
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-[#228B22]/15 bg-white p-8 shadow-md">
            <h3 className="mb-6 text-2xl font-bold text-[#113B1E]">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-1.5 block text-sm font-semibold text-[#113B1E]"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-[#F9FBF9] px-4 py-3 text-base text-gray-900 focus:border-[#228B22] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#228B22]/25"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-1.5 block text-sm font-semibold text-[#113B1E]"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-[#F9FBF9] px-4 py-3 text-base text-gray-900 focus:border-[#228B22] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#228B22]/25"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-semibold text-[#113B1E]"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-[#F9FBF9] px-4 py-3 text-base text-gray-900 focus:border-[#228B22] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#228B22]/25"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-sm font-semibold text-[#113B1E]"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-[#F9FBF9] px-4 py-3 text-base text-gray-900 focus:border-[#228B22] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#228B22]/25"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Volunteering">Volunteering</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Donation">Donation</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-semibold text-[#113B1E]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-[#F9FBF9] px-4 py-3 text-base text-gray-900 focus:border-[#228B22] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#228B22]/25"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#228B22] px-6 py-4 text-base font-bold text-white shadow-md transition hover:bg-[#113B1E]"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}