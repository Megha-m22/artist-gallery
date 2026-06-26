export default function ContactSection() {
  return (
    <section className="px-6 md:px-10 py-20 text-center">

      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Get in Touch
      </h2>

      <p className="text-[#5C4033] max-w-2xl mx-auto mb-10">
        Interested in a custom artwork or have questions about a piece?
        Feel free to reach out.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-6">

        <a
          href="mailto:artist@email.com"
          className="bg-[#8B4513] text-white px-8 py-4 rounded-md hover:bg-[#6F3410] transition"
        >
          Email Artist
        </a>

        <a
          href="https://wa.me/919999999999"
          target="_blank"
          className="border border-[#8B4513] px-8 py-4 rounded-md hover:bg-[#8B4513] hover:text-white transition"
        >
          WhatsApp
        </a>

      </div>

    </section>
  );
}