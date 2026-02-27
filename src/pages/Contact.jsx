import { useState } from "react";
import axios from "axios";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const API_BASE = import.meta.env.VITE_API_BASE;

function Contact() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(`${API_BASE}/contactus/`, formData);

      setMessage(
        res.data.message ||
          "Successfully sent. Our team will contact you."
      );

      setFormData({
        full_name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-purple-50 py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#681EAB]/10 blur-3xl" />
        <div className="absolute -bottom-28 -right-10 h-80 w-80 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      <div className="page-container relative z-10">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 inline-flex rounded-full border border-[#681EAB]/20 bg-[#681EAB]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#681EAB]">
            Let&apos;s Build Together
          </p>
          <h1 className="mb-4 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Contact Nexston
          </h1>
          <p className="text-lg text-slate-600">
            We help businesses and institutions with reliable, scalable, and modern IT
            solutions. Reach out to discuss your requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-2xl backdrop-blur sm:p-8 lg:grid-cols-[1.05fr_1.15fr] lg:p-10">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:p-7">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">Get in Touch</h2>
            <p className="mb-6 text-slate-600">
              Whether you need software development, IT consulting, automation, cloud solutions,
              or internship programs, our team is ready to assist you.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <FiMail className="mt-1 text-xl text-[#681EAB]" />
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <p className="text-slate-600">support@nexston.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <FiPhone className="mt-1 text-xl text-[#681EAB]" />
                <div>
                  <p className="font-semibold text-slate-900">Phone</p>
                  <p className="text-slate-600">+91 83019 81869</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <FiMapPin className="mt-1 text-xl text-[#681EAB]" />
                <div>
                  <p className="font-semibold text-slate-900">Office</p>
                  <p className="text-slate-600">
                    No. 4/461, 2nd Floor, Suite #697,<br />
                    Valamkottil Towers, Judgemukku,<br />
                    Kakkanad, Kochi - 682021
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-[#681EAB]/5 p-4">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#681EAB]">
                Our IT Services
              </h3>
              <ul className="grid grid-cols-2 gap-y-2 text-sm text-slate-700">
                <li>- Web Development</li>
                <li>- Backend & APIs</li>
                <li>- Cloud & DevOps</li>
                <li>- Automation & Bots</li>
                <li>- AI Solutions</li>
                <li>- Internship Programs</li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">Send Us a Message</h2>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 outline-none transition focus:border-[#681EAB] focus:ring-2 focus:ring-[#681EAB]/25"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 outline-none transition focus:border-[#681EAB] focus:ring-2 focus:ring-[#681EAB]/25"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 outline-none transition focus:border-[#681EAB] focus:ring-2 focus:ring-[#681EAB]/25"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Message</label>
                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-800 outline-none transition focus:border-[#681EAB] focus:ring-2 focus:ring-[#681EAB]/25"
                  required
                ></textarea>
              </div>

              {message && (
                <p className="rounded-lg bg-emerald-50 px-4 py-2 text-center text-sm font-medium text-emerald-700">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#681EAB] py-3 font-semibold text-white shadow-md transition hover:bg-[#54168A] disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
