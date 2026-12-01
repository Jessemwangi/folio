import { useState, type FormEvent } from "react";

const FORM_ENDPOINT = "https://formspree.io/f/maeornyo";

const buttonBase =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-lg px-6 py-3 transition-colors";

const fieldClass =
  "w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-600";

type Status = "idle" | "sending" | "sent" | "error";

const Contact = () => {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 scroll-mt-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-10">
          I am open to full-stack, back-end and DevOps roles in Finland, and to technical
          leadership or consulting work. Send a message below or email me directly.
        </p>

        <form onSubmit={handleSubmit} className="text-left space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium mb-1">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={fieldClass}
              />
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium mb-1">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              className={fieldClass}
            />
          </div>
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <button
              type="submit"
              disabled={status === "sending"}
              className={`${buttonBase} text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60`}
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "sent" && (
                <span className="text-green-700 dark:text-green-400">
                  Thank you, your message has been sent.
                </span>
              )}
              {status === "error" && (
                <span className="text-red-700 dark:text-red-400">
                  Something went wrong. Please email me directly instead.
                </span>
              )}
            </p>
          </div>
        </form>

        <p className="mt-12 mb-3 text-sm text-gray-600 dark:text-gray-400">Or email me directly</p>
        <div className="flex flex-col items-center gap-2">
          <a
            href="mailto:jessejzee@gmail.com"
            className="text-xl sm:text-2xl font-semibold text-blue-600 dark:text-blue-400 hover:underline break-all"
          >
            jessejzee@gmail.com
          </a>
          <a
            href="mailto:jesse@techsynergy.io"
            className="text-xl sm:text-2xl font-semibold text-blue-600 dark:text-blue-400 hover:underline break-all"
          >
            jesse@techsynergy.io
          </a>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="https://www.linkedin.com/in/jesse-mwangi/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} text-white bg-blue-600 hover:bg-blue-700`}
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Jessemwangi"
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} text-white bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600`}
          >
            GitHub
          </a>
          <a
            href="/Jesse_Mwangi_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} border border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40`}
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
