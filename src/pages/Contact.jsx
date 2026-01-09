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
      const res = await axios.post(
        `${API_BASE}/contactus/`,
        formData
      );

      // backend message shown directly
      setMessage(
        res.data.message ||
        "Successfully sent. Our team will contact you."
      );

      // reset form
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
            Contact Nexston
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We help businesses and institutions with reliable, scalable, and
            modern IT solutions. Reach out to discuss your requirements.
          </p>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl p-10">

          {/* LEFT – CONTACT INFO */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Get in Touch
            </h2>

            <p className="text-slate-600 mb-8">
              Whether you need software development, IT consulting, automation,
              cloud solutions, or internship programs, our team is ready to
              assist you.
            </p>

            <div className="space-y-6 text-slate-700">
              <div className="flex items-start gap-4">
                <FiMail className="text-indigo-600 text-xl mt-1" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p>support@nexston.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FiPhone className="text-indigo-600 text-xl mt-1" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p>+91 83019 81869</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FiMapPin className="text-indigo-600 text-xl mt-1" />
                <div>
                  <p className="font-semibold">Office</p>
                  <p>
                    No. 4/461, 2nd Floor, Suite #697,<br />
                    Valamkottil Towers, Judgemukku,<br />
                    Kakkanad, Kochi – 682021

                  </p>
                </div>
              </div>
            </div>

            {/* SERVICES LIST */}
            <div className="mt-10">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                Our IT Services
              </h3>
              <ul className="grid grid-cols-2 gap-y-2 text-slate-600 text-sm">
                <li>• Web Development</li>
                <li>• Backend & APIs</li>
                <li>• Cloud & DevOps</li>
                <li>• Automation & Bots</li>
                <li>• AI Solutions</li>
                <li>• Internship Programs</li>
              </ul>
            </div>
          </div>

          {/* RIGHT – CONTACT FORM */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Send Us a Message
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                ></textarea>
              </div>

              {message && (
                <p className="text-center text-sm font-medium text-green-600">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition disabled:opacity-60"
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
