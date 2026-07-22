"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import supabase from "@/lib/supabase/client";
import toast from "react-hot-toast";

type Artwork = {
  id: number;
  title: string;
  category: string;
  price: string;
  medium: string;
  dimensions: string;
  year: string;
  description: string;
  image: string;
};

export default function EditArtworkPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState<Artwork>({
    id: 0,
    title: "",
    category: "Abstract",
    price: "",
    medium: "",
    dimensions: "",
    year: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (id) {
        fetchArtwork();
    }
  }  , [id]);

  async function fetchArtwork() {
    const { data, error } = await supabase
      .from("artworks")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error(error);
      return;
    }

    setFormData(data);
    setLoading(false);
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
        const { error } = await supabase
        .from("artworks")
        .update({
            title: formData.title,
            category: formData.category,
            price: formData.price,
            medium: formData.medium,
            dimensions: formData.dimensions,
            year: formData.year,
            description: formData.description,
        })
        .eq("id", formData.id);

        if (error) throw error;

        toast.success("Artwork updated successfully!");

        router.push("/admin/dashboard");
    } catch (err) {
        console.error(err);
        toast.error("Failed to update artwork.");
    }
   }

  return (
    <section className="max-w-5xl mx-auto py-16 px-6">

      <h1 className="text-5xl font-bold mb-10">
        Edit Artwork
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-8"
      >

        <div>
          <label className="block mb-2 font-semibold">
            Title
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-4 border rounded-md"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full p-4 border rounded-md"
          >
            <option>Abstract</option>
            <option>Nature</option>
            <option>Portrait</option>
            <option>Landscape</option>
            <option>Contemporary</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 font-semibold">
            Price
          </label>

          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full p-4 border rounded-md"
          />
        </div>

        <div>
            <label className="block mb-2 font-semibold">
                Medium
            </label>

            <input
                type="text"
                name="medium"
                value={formData.medium}
                onChange={handleChange}
                className="w-full p-4 border rounded-md"
            />
        </div>

        <div>
            <label className="block mb-2 font-semibold">
                Dimensions
            </label>

            <input
                type="text"
                name="dimensions"
                value={formData.dimensions}
                onChange={handleChange}
                className="w-full p-4 border rounded-md"
            />
        </div>

        <div>
            <label className="block mb-2 font-semibold">
                Year
            </label>

            <input
                type="text"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full p-4 border rounded-md"
            />
        </div>

        <div>
            <label className="block mb-2 font-semibold">
                Description
            </label>

            <textarea
                rows={6}
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-4 border rounded-md"
            />
        </div>
        <button
            type="submit"
            className="bg-[#8B4513] text-white px-8 py-4 rounded-md hover:bg-[#6F3410]"
            >
            Update Artwork
        </button>   

      </form>
    

    </section>
  );
}