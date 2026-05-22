import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { orderId, grossAmount, customerEmail } = body;

    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    if (!serverKey) {
      return NextResponse.json(
        { error: "MIDTRANS_SERVER_KEY is missing in env" },
        { status: 500 },
      );
    }
 
    const tokenBase64 = Buffer.from(`${serverKey}:`).toString("base64");
 
    const response = await fetch(
      "https://app.sandbox.midtrans.com/snap/v1/transactions",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Basic ${tokenBase64}`,
        },
        body: JSON.stringify({
          transaction_details: {
            order_id: orderId,
            gross_amount: grossAmount,
          },
          customer_details: {
            email: customerEmail,
          }, 
          callbacks: {
            finish: "http://localhost:3000/premium/success", // Change to your real domain in production
            error: "http://localhost:3000/premium/failed",
            status: "http://localhost:3000/premium/success",
          },
          credit_card: {
            secure: true,
          },
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Midtrans API Error Details:", data);
      return NextResponse.json(
        { error: data.error_messages?.[0] || "Midtrans unauthorized" },
        { status: response.status },
      );
    }

    return NextResponse.json({ token: data.token });
  } catch (error: any) {
    console.error("Server API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
