import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { orderId, reason } = body;

    if (!orderId || !reason) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const complaint = await prisma.complaint.create({
      data: { orderId, reason }
    });

    return NextResponse.json({ message: "Complaint submitted", complaint });
  } catch (error) {
    console.error("Error submitting complaint:", error);
    return NextResponse.json({ error: "Failed to submit complaint" }, { status: 500 });
  }
}
