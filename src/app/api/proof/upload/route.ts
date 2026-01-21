import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { orderId, stage, imageUrl } = body;

    if (!orderId || !stage || !imageUrl) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const proof = await prisma.proof.create({
      data: { orderId, stage, imageUrl }
    });

    // Update order status
    await prisma.order.update({
      where: { id: orderId },
      data: { status: stage }
    });

    return NextResponse.json({ message: "Proof uploaded", proof });
  } catch (error) {
    console.error("Error uploading proof:", error);
    return NextResponse.json({ error: "Failed to upload proof" }, { status: 500 });
  }
}
