import { NextResponse } from "next/server";
import supabase from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { data, error } = await supabase
      .from("artworks")
      .insert([
        {
          title: body.title,
          category: body.category,
          price: body.price,
          medium: body.medium,
          dimensions: body.dimensions,
          year: body.year,
          description: body.description,
          image: body.image,
        },
      ])
      .select();

    if (error) {
      console.error(error);
      throw error;
    }

    return NextResponse.json({
      success: true,
      artwork: data,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to save artwork.",
      },
      { status: 500 }
    );
  }
}