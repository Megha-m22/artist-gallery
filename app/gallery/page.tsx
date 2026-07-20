"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import supabase from "@/lib/supabase/client";

type Artwork = {
  id: number;
  title: string;
  category: string;
  image: string;
  price: string;
  medium: string;
  dimensions: string;
  year: string;
  description: string;
};

export default function GalleryPage() {
  const filters = [
    "All",
    "Abstract",
    "Nature",
    "Portrait",
    "Landscape",
    "Contemporary",
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArtworks();
  }, []);

  async function fetchArtworks() {
    const { data, error } = await supabase
      .from("artworks")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setArtworks(data);
    } else {
      console.error(error);
    }

    setLoading(false);
  }

  const filteredArtworks = artworks.filter((art) => {
    const matchesCategory =
      selectedCategory === "All" ||
      art.category === selectedCategory;

    const matchesSearch = art.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />

      <section className="min-h-screen px-10 py-20">

        <h1 className="text-6xl font-bold text-center mb-4">
          Gallery
        </h1>

        <p className="text-center text-[#5C4033] mb-16">
          Explore the complete collection.
        </p>

        <div className="max-w-xl mx-auto mb-10">
          <input
            type="text"
            placeholder="Search artworks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-4 rounded-lg border border-[#C8A98B] bg-transparent outline-none focus:border-[#8B4513]"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedCategory(filter)}
              className={`px-6 py-3 rounded-full border transition ${
                selectedCategory === filter
                  ? "bg-[#8B4513] text-white border-[#8B4513]"
                  : "border-[#C8A98B] hover:bg-[#8B4513] hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center text-2xl">
            Loading artworks...
          </div>
        ) : filteredArtworks.length === 0 ? (
          <div className="text-center text-2xl">
            No artworks found.
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {filteredArtworks.map((art, index) => (
              <Link
                href={`/artwork/${art.id}`}
                key={art.id}
                className="group cursor-pointer block mb-8 break-inside-avoid"
              >
                <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition duration-300">
                  <img
                    src={art.image}
                    alt={art.title}
                    className={`w-full object-cover rounded-lg group-hover:scale-105 transition duration-500 ${
                      index % 3 === 0
                        ? "h-[550px]"
                        : index % 3 === 1
                        ? "h-[400px]"
                        : "h-[700px]"
                    }`}
                  />
                </div>

                <h2 className="text-2xl mt-4">
                  {art.title}
                </h2>

                <p className="text-[#6B4F3A]">
                  {art.category}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}