export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[#C8A98B] mt-24 px-6 md:px-10 py-10"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

        {/* Left */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-[#2B1B12]">
            LEKH.ART
          </h2>

          <p className="text-[#8B4513] font-medium mt-1">
            MILI MESHRAM
          </p>

          <p className="text-[#6B4F3A] mt-3">
            Minimal Strokes. Maximum Impact.
          </p>

          <p className="text-sm text-[#6B4F3A] mt-4">
            © 2026 LEKH.ART. All Rights Reserved.
          </p>
        </div>

        {/* Right */}
        <div className="flex flex-col items-center md:items-end gap-2 text-[#6B4F3A]">

          <a
            href="https://instagram.com/lekh.art20"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#8B4513] transition"
          >
            Instagram: @lekh.art20
          </a>

          <p>
            Email: Coming Soon
          </p>

          <p>
            WhatsApp: Coming Soon
          </p>

        </div>

      </div>
    </footer>
  );
}