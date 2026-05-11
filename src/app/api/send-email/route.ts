import "dotenv/config";
import { NextResponse } from "next/server";
import { Resend } from "resend";

console.log("ENV:", process.env.RESEND_API_KEY);

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, company, email, phone } = await req.json();

    // Validation
    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: "Name and Email are required" },
        { status: 400 }
      );
    }

    // 1️⃣ Email to YOU (Admin)
    await resend.emails.send({
      from: "onboarding@resend.dev",
      
      to: "connect.liftoff@gmail.com", // 🔥 replace this
      subject: "New Client Inquiry",
      html: `
        <h2>New Inquiry Received</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Company:</strong> ${company || "Not provided"}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
      `
    });

    // 2️⃣ Email to USER
    await resend.emails.send({
      from: "Liftoff Media <onboarding@resend.dev>",
      
      to: email, // send to user's email
      
      subject: "We received your request",
      html: `
        <h2>Thank you, ${name}!</h2>
        <p>We’ve received your inquiry and will contact you soon.</p>
        <br/>
        <h4>Your Details:</h4>
        <p><strong>Company:</strong> ${company || "Not provided"}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
      `
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

// console.log("ENV:", process.env.RESEND_API_KEY);