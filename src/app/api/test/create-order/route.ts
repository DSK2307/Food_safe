import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    // Create a test order with sample data
    const order = await prisma.order.create({
      data: {
        customerName: "Test Customer",
        restaurantId: "restaurant_001",
        status: "PLACED",
      },
    });

    return NextResponse.json({ 
      message: "Test order created successfully", 
      order,
      trackingUrl: `/order/${order.id}`
    });
  } catch (error) {
    console.error("Error creating test order:", error);
    return NextResponse.json({ error: "Failed to create test order" }, { status: 500 });
  }
}
