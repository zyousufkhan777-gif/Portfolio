
import React, { useState } from "react";
import {
  FaGithub,
  FaInstagram,
  FaWhatsapp,
  FaArrowUpRightFromSquare,
  FaPaperPlane,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const contacts = [
  {
    id: 1,
    title: "Email",
    value: "z.yousufkhan777@gmail.com",
    href: "mailto:z.yousufkhan777@gmail.com",
    icon: MdEmail,
  },
  {
    id: 2,
    title: "WhatsApp",
    value: "+55 11 92205-6698",
    href: "https://wa.me/5511922056698",
    icon: FaWhatsapp,
  },
  {
    id: 3,
    title: "GitHub",
    value: "View my repositories",
    href: "https://github.com/zyousufkhan777-gif",
    icon: FaGithub,
  },
  {
    id: 4,
    title: "Instagram",
    value: "@yousuf_omarzai",
    href: "https://instagram.com/yousuf_omarzai",
    icon: FaInstagram,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    const whatsappMessage = `
Hello! I received a new message from my portfolio.

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
    `;

    const whatsappURL = `https://wa.me/5511922056698?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080a09] px-6 py-24 text-white"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-lime-400/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <div data-aos="fade-up" className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm font-medium tracking-wider text-lime-400">
            GET IN TOUCH
          </span>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Let's Work <span className="text-lime-400">Together</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Have a project in mind or want to discuss an opportunity?
            Send me a message. I'd love to hear from you.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <a
                key={contact.id}
                href={contact.href}
                target={contact.id === 1 ? undefined : "_blank"}
                rel={contact.id === 1 ? undefined : "noopener noreferrer"}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative flex flex-col items-center rounded-2xl border border-white/10 bg-[#101411] p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:border-lime-400/40 hover:shadow-[0_15px_50px_rgba(163,230,53,0.08)]"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 transition-all duration-300 group-hover:scale-110">
                  <Icon className="text-3xl text-lime-400" />
                </div>

                <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-lime-400">
                  {contact.title}
                </h3>

                <p className="break-all text-sm text-gray-400">
                  {contact.value}
                </p>

                <FaArrowUpRightFromSquare className="absolute right-5 top-5 text-sm text-gray-600 transition-colors group-hover:text-lime-400" />
              </a>
            );
          })}
        </div>

        {/* Contact Form */}
        <div
          data-aos="fade-up"
          className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#101411] shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-5">

            {/* Left Side */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-lime-400 p-8 text-black md:col-span-2 md:p-10">
              <div>
                <span className="text-sm font-bold tracking-widest">
                  CONTACT ME
                </span>

                <h3 className="mt-5 text-3xl font-extrabold leading-tight md:text-4xl">
                  Let's start a conversation.
                </h3>

                <p className="mt-5 leading-7 text-black/70">
                  Tell me about your project, idea, or opportunity.
                  I'll be happy to hear from you.
                </p>
              </div>

              <div className="mt-12">
                <a
                  href="https://wa.me/5511922056698"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-bold transition-transform hover:translate-x-1"
                >
                  <FaWhatsapp className="text-2xl" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full border-[30px] border-black/5" />
            </div>

            {/* Form */}
            <div className="p-7 md:col-span-3 md:p-10">
              <h3 className="mb-2 text-2xl font-bold">
                Send Me a Message
              </h3>

              <p className="mb-8 text-sm text-gray-400">
                Fill out the form and continue through WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#080a09] px-4 py-3.5 text-white outline-none transition-all placeholder:text-gray-600 focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Your Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#080a09] px-4 py-3.5 text-white outline-none transition-all placeholder:text-gray-600 focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#080a09] px-4 py-3.5 text-white outline-none transition-all placeholder:text-gray-600 focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows="5"
                    required
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#080a09] px-4 py-3.5 text-white outline-none transition-all placeholder:text-gray-600 focus:border-lime-400 focus:ring-2 focus:ring-lime-400/10"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-lime-400 px-6 py-4 font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/20"
                >
                  <FaPaperPlane />
                  Send Message via WhatsApp
                </button>

                <p className="text-center text-xs leading-6 text-gray-500">
                  WhatsApp will open with your message ready to send.
                  You must press Send in WhatsApp to deliver it.
                </p>

              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
