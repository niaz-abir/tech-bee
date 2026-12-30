"use client";

import React, { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import emailjs from "@emailjs/browser";

interface ContactFormData {
  name: string;
  email: string;
  service: string;
  message: string;
}

interface FormStatus {
  type: "success" | "error" | "";
  message: string;
}

const ContactUs = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState<boolean>(false);

  const [status, setStatus] = useState<FormStatus>({
    type: "",
    message: "",
  });

  // EmailJS Configuration
  const SERVICE_ID = "service_eg7quvk";
  const TEMPLATE_ID = "template_ei3sxw2";
  const PUBLIC_KEY = "B9eRXvIMGw4yENXED";

  // Handle Input Changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Form Submission
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          service: formData.service,
          message: formData.message,
        },
        {
          publicKey: PUBLIC_KEY,
        },
      );

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (error: unknown) {
      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message: "Failed to send message. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-4 lg:py-12">
        {/* SECTION HEADING */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Get in Touch
          </h2>
        </div>

        <div className="grid w-full items-start gap-12 md:grid-cols-2">
          {/* LEFT SECTION - CONTACT INFORMATION */}
          <div className="mt-4">
            <h1 className="text-3xl font-bold text-white">
              Let’s start a conversation today,
            </h1>

            <p className="mb-12 mt-3 text-lg font-medium text-gray-300">
              Reach out to us and we’ll be happy to assist you.
            </p>

            <div className="space-y-8">
              {/* ADDRESS */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-purple-700 text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>

                <div>
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    Our Address
                  </h3>
                  <p className="text-gray-400">2510 164th St Apt F207,</p>
                  <p className="text-gray-400">
                    Lynnwood, Washington 98087, United States.
                  </p>
                </div>
              </div>

              {/* CONTACT */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-purple-700 text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.73 2.03Z" />
                  </svg>
                </div>

                <div>
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    Contact
                  </h3>
                  <p className="text-gray-400">Mobile: +1 (425) 548-4872</p>
                  <p className="text-gray-400">Mail: techbee@gmail.com</p>
                </div>
              </div>

              {/* WORKING HOURS */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-purple-700 text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>

                <div>
                  <h3 className="mb-2 text-lg font-semibold text-white">
                    Working Hours
                  </h3>
                  <p className="text-gray-400">
                    Monday - Friday: 08:00 - 17:00
                  </p>
                  <p className="text-gray-400">
                    Saturday &amp; Sunday: 08:00 - 12:00
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION - CONTACT FORM */}
          <div
            id="form"
            className="rounded-xl border border-white/10 bg-[#150c2e] p-6 shadow-xl sm:p-8"
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Send Us a Message
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                Tell us about your project. We'd love to hear from you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* NAME */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  autoComplete="name"
                  className="w-full rounded-lg border border-white/10 bg-[#44363e] px-4 py-3 text-white outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-white/10 bg-[#44363e] px-4 py-3 text-white outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
              </div>

              {/* SERVICE */}
              <div>
                <label
                  htmlFor="contact-service"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Select Service
                </label>

                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#44363e] px-4 py-3 text-white outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                >
                  <option value="" disabled>
                    Choose a service
                  </option>

                  <option value="Web Development">Web Development</option>

                  <option value="Web Design">Web Design</option>

                  <option value="UI/UX Design">UI/UX Design</option>

                  <option value="Digital Marketing">Digital Marketing</option>

                  <option value="Other">Other</option>
                </select>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  required
                  rows={5}
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#44363e] px-4 py-3 text-white outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
              </div>

              {/* SUCCESS / ERROR MESSAGE */}
              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${
                    status.type === "success"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {status.message}
                </p>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-purple-700 px-6 py-3 font-semibold text-white transition duration-300 hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message →"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
