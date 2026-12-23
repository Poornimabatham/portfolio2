import React, { useState, useRef } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiSend } from "react-icons/fi";
import GlowCard from "./GlowCard";

// STEP: copy these values from the HTML code of your Zoho webform
const ZOHO_URL = "https://crm.zoho.in/crm/WebToLeadForm";
// const ZOHO_HIDDEN = {
//   xnQsjsdp: "PASTE_FROM_ZOHO",
//   xmIwtLD: "PASTE_FROM_ZOHO",
//   actionType: "PASTE_FROM_ZOHO",
//   returnURL: "PASTE_FROM_ZOHO",
//   Company: "Portfolio Visitor",
// };

const ZOHO_HIDDEN = {
  xnQsjsdp: "ae9e2163789dba7fdfd89770cc092fd9d2da84a0faf3574177c7a1e6513cbd99",
  zc_gad: "",
  xmIwtLD:
    "e5e242511284631c92b5f98001c36a1761cb087dceb4e0598b748e24805830c70d6fb5a117a3ffd654871854018747b9",
  actionType: "TGVhZHM=",
  returnURL: "https://portfolio2-flame-kappa.vercel.app/",
  aG9uZXlwb3Q: "", // honeypot: a hidden spam trap, keep it empty
  Company: "Portfolio Visitor",
};

// The keys match the field names that Zoho expects
const EMPTY_FORM = { "Last Name": "", Email: "", Description: "" };

const inputClass =
  "rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-cyan-400";
const inputStyle = { backgroundColor: "#0f172a", border: "1px solid #334155" };

const CONTACTS = [
  { icon: <MdEmail />, text: "pbatham21@gmail.com" },
  { icon: <FaPhone />, text: "+91 9329026509" },
  { icon: <FaMapMarkerAlt />, text: "Gwalior, Madhya Pradesh, India" },
];

const SOCIALS = [
  { icon: <FaGithub />, href: "https://github.com/Poornimabatham" },
  { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/poornima-batham" },
  { icon: <FaFacebook />, href: "https://www.facebook.com/poornima.batham" },
];

const Contact = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const sent = useRef(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // No preventDefault here, so the browser sends the form to Zoho
  const handleSubmit = () => {
    sent.current = true;
  };

  // Runs when the hidden iframe receives Zoho's response
  const handleLoad = () => {
    if (!sent.current) return; // ignore the first empty load
    sent.current = false;
    alert("Thank you! Your message was submitted.");
    setForm(EMPTY_FORM);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Heading */}
      <div className="flex items-center justify-center bg-gray-100 p-2 rounded-xl shadow-md hover:shadow-2xl transition-shadow duration-300 mb-6 tag-line bottom-border">
        <h1 className="text-2xl">Contact</h1>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left - Form */}
        <GlowCard className="text-white p-6" style={{ background: "#000" }}>
          <p className="text-sm text-gray-300 mb-6">
            If you have any questions or concerns, please don't hesitate to
            contact me. I am open to any work opportunities that align with my
            skills and interests.
          </p>

          {/* Hidden iframe stops the page from redirecting */}
          <iframe
            name="zohoFrame"
            title="zoho"
            onLoad={handleLoad}
            style={{ display: "none" }}
          />

          <form
            action={ZOHO_URL}
            method="POST"
            target="zohoFrame"
            acceptCharset="UTF-8"
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            {Object.entries(ZOHO_HIDDEN).map(([name, value]) => (
              <input key={name} type="hidden" name={name} value={value} />
            ))}

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-300">Your Name:</label>
              <input
                type="text"
                name="Last Name"
                value={form["Last Name"]}
                onChange={handleChange}
                required
                className={inputClass}
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-300">Your Email:</label>
              <input
                type="email"
                name="Email"
                value={form.Email}
                onChange={handleChange}
                required
                className={inputClass}
                style={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-300">Your Message:</label>
              <textarea
                name="Description"
                value={form.Description}
                onChange={handleChange}
                required
                rows={5}
                className={`${inputClass} resize-none`}
                style={inputStyle}
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 text-white text-sm font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity w-full tracking-widest"
              style={{
                background: "linear-gradient(to right, #24c6dc, #514a9d)",
              }}
            >
              SEND MESSAGE <FiSend />
            </button>
          </form>
        </GlowCard>

        {/* Right - Contact Info */}
        <GlowCard className="text-white p-6" style={{ background: "#000" }}>
          <div className="flex flex-col justify-center gap-6 px-4">
            {CONTACTS.map((c) => (
              <div key={c.text} className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-cyan-400 text-xl"
                  style={{ backgroundColor: "#1e293b" }}
                >
                  {c.icon}
                </div>
                <span className="text-white text-sm">{c.text}</span>
              </div>
            ))}

            <div className="flex gap-4 mt-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-full flex items-center justify-center text-gray-300 hover:text-cyan-400 transition-colors text-xl"
                  style={{ backgroundColor: "#1e293b" }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </GlowCard>
      </div>
    </div>
  );
};

export default Contact;
