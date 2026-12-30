
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all fields.");
      setSuccess("");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("https://zaitonabay-production.up.railway.app/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          message
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message.");
      }

      setSuccess("Your message was sent successfully!");

      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#f5f5f5] text-[#222]">
      <section
        className="relative min-h-[75vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "`url(${process.env.PUBLIC_URL}/image/contactus.jpg)`" }}
      >
        <div className="absolute inset-0 bg-black/30"></div>

        <Navbar />

        <div className="relative z-10 flex min-h-[calc(75vh-100px)] items-center justify-center px-5 text-center">
          <h1 className="text-[80px] font-bold tracking-wider text-white opacity-80 max-lg:text-[60px] max-sm:text-[38px]">
            CONTACT US
          </h1>
        </div>
      </section>

      <section className="px-5 py-12 text-center">
        <h2 className="mb-3 text-3xl font-bold max-sm:text-2xl">
          Get In Touch
        </h2>

        <p className="mx-auto max-w-[700px] text-lg leading-relaxed max-sm:text-base">
          If you have any question about Zaitunay Bay, hotels, restaurants, or
          tourist attractions, you can send us a message.
        </p>
      </section>

      <section className="mx-auto mb-12 flex max-w-[1000px] flex-wrap justify-center gap-8 px-5">
        <div className="w-[420px] rounded-lg bg-white p-6 shadow-lg max-sm:w-full">
          <h2 className="mb-5 text-center text-2xl font-bold">Contact Form</h2>

          <form onSubmit={handleSubmit}>
            <label className="mb-2 block font-bold">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="mb-4 w-full rounded border border-gray-300 p-3 outline-none focus:border-black"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <label className="mb-2 block font-bold">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="mb-4 w-full rounded border border-gray-300 p-3 outline-none focus:border-black"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label className="mb-2 block font-bold">Message or Feedback</label>
            <textarea
              placeholder="Write your message"
              rows="5"
              className="mb-4 w-full rounded border border-gray-300 p-3 outline-none focus:border-black"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            ></textarea>

            {error && (
              <p className="mb-4 text-center font-bold text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p className="mb-4 text-center font-bold text-green-600">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded bg-black px-5 py-3 text-white transition hover:bg-gray-700 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        <div className="w-[420px] rounded-lg bg-white p-6 text-center shadow-lg max-sm:w-full">
          <h2 className="mb-5 text-2xl font-bold">Contact Information</h2>

          <p className="mb-4 text-lg">
            <strong>Location:</strong>
            <br />
            Zaitunay Bay, Beirut, Lebanon
          </p>

          <p className="mb-4 text-lg">
            <strong>Email:</strong>
            <br />
            info@zaitunaybay.com
          </p>

          <p className="mb-4 text-lg">
            <strong>Phone:</strong>
            <br />
            +961 00 000 000
          </p>

          <p className="text-lg">
            <strong>Opening Hours:</strong>
            <br />
            Monday - Sunday
            <br />
            10:00 AM - 12:00 AM
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;
