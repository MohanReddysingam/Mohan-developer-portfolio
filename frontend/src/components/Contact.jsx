
import { useState } from "react";

function Contact() {
  const initialForm = {
    name: "",
    email: "",
    company: "",
    message: ""
  };

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const apiUrl =
        import.meta.env.VITE_API_URL ||
        "http://127.0.0.1:8000";

      const response = await fetch(
        `${apiUrl}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      if (!response.ok) {
        throw new Error("Unable to send message");
      }

      setStatus({
        type: "success",
        message: "Message sent successfully!"
      });

      setForm(initialForm);

    } catch (error) {
      setStatus({
        type: "error",
        message:
          "Failed to send message. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" id="contact">

      <p className="section-label">
        LET'S CONNECT
      </p>

      <h2 className="section-title">
        Contact Me
      </h2>

      <div className="contact-card">

        <h2>Have an opportunity for me?</h2>

        <p>
          I am interested in Full Stack Developer,
          Frontend Developer and Python Developer roles.
        </p>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <label htmlFor="name">Full Name</label>

          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            minLength={2}
            maxLength={100}
            required
          />

          <label htmlFor="email">
            Email Address
          </label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            maxLength={254}
            required
          />

          <label htmlFor="company">
            Company Name (Optional)
          </label>

          <input
            id="company"
            type="text"
            name="company"
            placeholder="Enter company name"
            value={form.company}
            onChange={handleChange}
            maxLength={150}
          />

          <label htmlFor="message">
            Message
          </label>

          <textarea
            id="message"
            name="message"
            placeholder="Tell me about the opportunity"
            rows={5}
            value={form.message}
            onChange={handleChange}
            minLength={5}
            maxLength={3000}
            required
          />

          <button
            type="submit"
            className="btn primary"
            disabled={loading}
          >
            {loading
              ? "Sending..."
              : "Send Message"}
          </button>

          {status.message && (
            <p
              role="status"
              className={
                status.type === "success"
                  ? "success-msg"
                  : "error-msg"
              }
            >
              {status.message}
            </p>
          )}

        </form>
      </div>
    </section>
  );
}

export default Contact;
