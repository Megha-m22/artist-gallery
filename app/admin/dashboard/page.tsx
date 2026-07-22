"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import supabase from "@/lib/supabase/client";
import toast from "react-hot-toast";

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

export default function DashboardPage() {
  const router = useRouter();

  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/login");
      return;
    }

    fetchArtworks();
  }

  async function fetchArtworks() {
    const { data, error } = await supabase
      .from("artworks")
      .select("*")
      .order("id", { ascending: false });

    if (!error && data) {
      setArtworks(data);
    }

    setLoading(false);
  }

  async function deleteArtwork(artwork: Artwork) {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${artwork.title}"?`
    );

    if (!confirmDelete) return;

    try {
      // Delete image from Storage
      const imagePath = artwork.image.split("/").pop();

      if (imagePath) {
        const { error: storageError } = await supabase.storage
          .from("artworks")
          .remove([imagePath]);

        if (storageError) {
          console.error(storageError);
        }
      }

      // Delete artwork from Database
      const { error } = await supabase
        .from("artworks")
        .delete()
        .eq("id", artwork.id);

      if (error) throw error;

      fetchArtworks();

      toast.success("Artwork deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete artwork.");
    }
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    toast.success("Logged out successfully!");

    if (error) {
      toast.error("Failed to logout.");
      return;
    }

    router.push("/login");
  }

  const filteredArtworks = artworks.filter((artwork) =>
    artwork.title.toLowerCase().includes(search.toLowerCase()) ||
    artwork.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="min-h-screen px-6 py-16 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-5xl font-bold">
          Admin Dashboard
        </h1>

        <div className="flex gap-4">
          <Link
            href="/admin/add-artwork"
            className="bg-[#8B4513] text-white px-6 py-3 rounded-md hover:bg-[#6F3410] transition"
          >
            + Add Artwork
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md transition"
          >
            Logout
          </button>
        </div>
      </div>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search artworks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B4513]"
        />
      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-[#F8EFE6] rounded-xl p-8 shadow">
          <h2 className="text-xl font-semibold">
            Total Artworks
          </h2>

          <p className="text-5xl font-bold text-[#8B4513] mt-4">
            {artworks.length}
          </p>
        </div>

        <div className="bg-[#F8EFE6] rounded-xl p-8 shadow">
          <h2 className="text-xl font-semibold">
            Available
          </h2>

          <p className="text-5xl font-bold text-green-600 mt-4">
            {artworks.length}
          </p>
        </div>

        <div className="bg-[#F8EFE6] rounded-xl p-8 shadow">
          <h2 className="text-xl font-semibold">
            Sold
          </h2>

          <p className="text-5xl font-bold text-red-600 mt-4">
            0
          </p>
        </div>
      </div>

      {/* Table */}

      {loading ? (
        <p>Loading artworks...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl shadow">
          <table className="w-full bg-white">
            <thead className="bg-[#8B4513] text-white">
              <tr>
                <th className="p-4 text-left">Image</th>
                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Category</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredArtworks.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-16 text-center text-gray-500"
                  >
                    <div className="flex flex-col items-center gap-4">
                      <span className="text-6xl">🎨</span>

                      <h3 className="text-2xl font-semibold text-[#2B1B12]">
                        No artworks found
                      </h3>

                      <p>
                        Try a different search or add your first artwork.
                      </p>

                      <Link
                        href="/admin/add-artwork"
                        className="mt-2 bg-[#8B4513] text-white px-6 py-3 rounded-md hover:bg-[#6F3410] transition"
                      >
                        + Add Artwork
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredArtworks.map((artwork) => (
                  <tr
                    key={artwork.id}
                    className="border-b hover:bg-[#F8EFE6]"
                  >
                    <td className="p-4">
                      <Image
                        src={artwork.image}
                        alt={artwork.title}
                        width={80}
                        height={80}
                        className="rounded-lg object-cover"
                        style={{
                          width: "80px",
                          height: "80px",
                        }}
                      />
                    </td>

                    <td className="p-4 font-semibold">
                      {artwork.title}
                    </td>

                    <td className="p-4">
                      {artwork.category}
                    </td>

                    <td className="p-4">
                      {artwork.price}
                    </td>

                    <td className="p-4 space-x-3">
                      <Link
                        href={`/admin/edit-artwork/${artwork.id}`}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => deleteArtwork(artwork)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      )}
    </section>
  );
}