export default function Footer() {
  return (
    <footer id="contact" className="border-t border-[#C8A98B] mt-24 px-10 py-10">

      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold text-[#2B1B12]">
            ArtistName
          </h2>

          <p className="text-[#6B4F3A] mt-2">
            Original artworks crafted with passion.
          </p>
        </div>

        <div className="flex gap-6 text-[#6B4F3A]">
          <p className="hover:text-[#8B4513] cursor-pointer">
            Instagram
          </p>

          <p className="hover:text-[#8B4513] cursor-pointer">
            Email
          </p>

          <p className="hover:text-[#8B4513] cursor-pointer">
            WhatsApp
          </p>
        </div>

      </div>

    </footer>
  );
}