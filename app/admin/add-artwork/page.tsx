"use client";

import { useState } from "react";
import supabase from "@/lib/supabase/client";

export default function AddArtworkPage() {
  const [formData, setFormData] = useState({
    title: "",
    category: "Abstract",
    price: "",
    medium: "",
    dimensions: "",
    year: "",
    description: "",
    image: null as File | null,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      if (!formData.image) {
        setMessage("Please select an image.");
        setLoading(false);
        return;
      }

      // Upload image
      const fileName = `${Date.now()}-${formData.image.name}`;

      const { error: uploadError } = await supabase.storage
        .from("artworks")
        .upload(fileName, formData.image);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("artworks").getPublicUrl(fileName);

      // Save artwork
      const response = await fetch("/api/artworks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          category: formData.category,
          price: formData.price,
          medium: formData.medium,
          dimensions: formData.dimensions,
          year: formData.year,
          description: formData.description,
          image: publicUrl,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setMessage("Artwork added successfully!");

        setFormData({
          title: "",
          category: "Abstract",
          price: "",
          medium: "",
          dimensions: "",
          year: "",
          description: "",
          image: null,
        });
      } else {
        setMessage("Failed to save artwork.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong.");
    }

    setLoading(false);
  }

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold mb-12">
        Add New Artwork
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">

        <div>
          <label className="block mb-2 font-semibold">
            Artwork Title
          </label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Golden Horizon"
            className="w-full p-4 rounded-md border border-[#C8A98B]"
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
            className="w-full p-4 rounded-md border border-[#C8A98B]"
          >
            <option>Abstract</option>
            <option>Nature</option>
            <option>Portrait</option>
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
            placeholder="₹12,000"
            className="w-full p-4 rounded-md border border-[#C8A98B]"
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
            placeholder="Acrylic on Canvas"
            className="w-full p-4 rounded-md border border-[#C8A98B]"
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
            placeholder="24 × 36 inches"
            className="w-full p-4 rounded-md border border-[#C8A98B]"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">
            Year
          </label>

          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            placeholder="2026"
            className="w-full p-4 rounded-md border border-[#C8A98B]"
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
            placeholder="Describe the artwork..."
            className="w-full p-4 rounded-md border border-[#C8A98B]"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">
            Artwork Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setFormData({
                ...formData,
                image: e.target.files?.[0] || null,
              })
            }
            className="w-full p-4 rounded-md border border-[#C8A98B]"
          />

          {formData.image && (
            <p className="mt-2 text-sm text-gray-600">
              Selected: {formData.image.name}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-[#8B4513] text-white px-8 py-4 rounded-md hover:bg-[#6F3410]"
        >
          {loading ? "Saving..." : "Save Artwork"}
        </button>

        {message && (
          <p className="font-semibold mt-4">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}