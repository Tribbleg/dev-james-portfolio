import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

function Contactme() {
  const form = useRef();

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const inputStyle =
    "w-full rounded-lg border border-slate-600 bg-[#192A3A] px-4 py-3 text-white outline-none transition focus:border-[#70E7D5] placeholder:text-slate-400";

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_k0f2hkm",
        "template_4obek28",
        form.current,
        {
          publicKey: "CP1vGQ9ztH7qUR9zn",
        }
      )
      .then(() => {
        setStatus("Message sent successfully! I'll get back to you soon.");
        form.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("Message could not be sent. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <main className="min-h-screen bg-[#1C2534] px-4 py-16 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Contact <span className="text-[#D868E8]">Me</span>
          </h1>

          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Have a project in mind? Let's talk.
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#70E7D5]"></div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <section>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Get in <span className="text-[#70E7D5]">Touch</span>
            </h2>

            <p className="mt-5 max-w-lg leading-7 text-slate-300">
              I'd love to hear from you. Whether you have a project, a question,
              or just want to say hello.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=godwinjamesjames@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 flex items-center gap-4 rounded-2xl border border-[#D868E8] p-5 text-white transition hover:bg-[#D868E8]/10"
            >
              <span className="text-3xl text-[#D868E8]">✉</span>
              <span className="break-all font-medium">
                godwinjamesjames@gmail.com
              </span>
            </a>

            <div className="mt-7">
              <h3 className="mb-4 font-semibold">Connect with me</h3>

              <div className="flex gap-4">
                <a
                  href="https://github.com/Tribbleg"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#70E7D5] text-xl transition hover:bg-[#70E7D5] hover:text-[#1C2534]"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/godwin-james-073634363/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#70E7D5] text-xl transition hover:bg-[#70E7D5] hover:text-[#1C2534]"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://x.com/MrDevJames"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#70E7D5] text-xl transition hover:bg-[#70E7D5] hover:text-[#1C2534]"
                >
                  <FaXTwitter />
                </a>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#70E7D5] bg-[#192A3A] p-5 shadow-[0_0_20px_rgba(112,231,213,0.08)] sm:p-8">
            <h2 className="mb-2 text-2xl font-bold">
              Send Me a <span className="text-[#70E7D5]">Message</span>
            </h2>

            <p className="mb-7 text-sm text-slate-300">
              Fill out the form below and tell me about your project.
            </p>

            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Full Name <span className="text-[#D868E8]">*</span>
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email Address <span className="text-[#D868E8]">*</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Subject <span className="text-[#D868E8]">*</span>
                </label>

                <select
                  name="subject"
                  required
                  defaultValue=""
                  className={inputStyle}
                >
                  <option value="" disabled>
                    Select a subject
                  </option>
                  <option value="Website Development">
                    Website Development
                  </option>
                  <option value="E-commerce Website">E-commerce Website</option>
                  <option value="Web Application">Web Application</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Message <span className="text-[#D868E8]">*</span>
                </label>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your message..."
                  required
                  className={`${inputStyle} resize-none`}
                ></textarea>
              </div>

              {status && (
                <p
                  role="status"
                  className={
                    status.startsWith("Message sent")
                      ? "text-sm text-[#70E7D5]"
                      : "text-sm text-red-400"
                  }
                >
                  {status}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-[#D868E8] px-6 py-4 font-bold text-[#1C2534] transition duration-300 hover:bg-[#70E7D5] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message →"}
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Contactme;
