const buttonBase =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-lg px-6 py-3 transition-colors";

const Contact = () => {
  return (
    <section id="contact" className="py-20 sm:py-24 scroll-mt-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-10">
          I am open to full-stack, back-end and DevOps roles in Finland, and to technical
          leadership or consulting work. The quickest way to reach me is email.
        </p>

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
