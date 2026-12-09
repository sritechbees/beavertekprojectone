
import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

type ApiResponse = {
  success: boolean;
  message: string;
};

type ContactRequest = {
  fullName?: string;
  email?: string;
  phone?: string;
  organization?: string;
  role?: string;
  message?: string;
};

const clean = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);

    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    const body = (req.body ?? {}) as ContactRequest;

    const fullName = clean(body.fullName);
    const email = clean(body.email).toLowerCase();
    const phone = clean(body.phone);
    const organization = clean(body.organization);
    const role = clean(body.role);
    const message = clean(body.message);

    // Required field validation
    if (!fullName || !email || !phone || !role) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Length validation
    if (
      fullName.length > 100 ||
      email.length > 254 ||
      phone.length > 30 ||
      organization.length > 150 ||
      role.length > 200 ||
      message.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    // Name validation
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ.'\s-]+$/.test(fullName)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid name.",
      });
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Phone validation
    const phoneDigits = phone.replace(/\D/g, "");

    if (
      !/^\+?[0-9\s()-]+$/.test(phone) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid phone number.",
      });
    }

    // Vercel environment variables
    const emailUser = process.env.EMAIL_USER?.trim();
    const emailPassword = process.env.EMAIL_APP_PASSWORD?.replace(/\s/g, "");
    const ownerEmail = process.env.OWNER_EMAIL?.trim();

    if (!emailUser || !emailPassword || !ownerEmail) {
      console.error("Email configuration is missing.", {
        EMAIL_USER: Boolean(emailUser),
        EMAIL_APP_PASSWORD: Boolean(emailPassword),
        OWNER_EMAIL: Boolean(ownerEmail),
      });

      return res.status(500).json({
        success: false,
        message: "Email service is not configured. Please contact us directly.",
      });
    }

    // Gmail transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPassword,
      },
    });

    // Send email
    await transporter.sendMail({
      from: `"BeaverTek Website" <${emailUser}>`,
      to: ownerEmail,
      replyTo: email,
      subject: `New BeaverTek Inquiry - ${fullName}`,

      text: `
New Contact Form Submission

Full Name: ${fullName}
Email: ${email}
Phone: ${phone}
Company: ${organization || "Not provided"}
What can we help with?: ${role}

Message:
${message || "No message provided"}
      `,

      html: `
        <div style="font-family: Arial, sans-serif; color: #222; line-height: 1.6;">
          <h2 style="color: #3E7BD6;">New BeaverTek Contact Inquiry</h2>

          <p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Company:</strong> ${escapeHtml(organization || "Not provided")}</p>
          <p><strong>What can we help with?:</strong> ${escapeHtml(role)}</p>

          <h3>Message</h3>
          <p style="white-space: pre-wrap;">${escapeHtml(message || "No message provided")}</p>
        </div>
      `,
    });

    console.info("BeaverTek contact email sent successfully.");

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully.",
    });

  } catch (error: unknown) {
    const err =
      error instanceof Error ? error : new Error(String(error));

    const details = error as {
      code?: string;
      command?: string;
      responseCode?: number;
    };

    console.error("Nodemailer error details:", {
      name: err.name,
      message: err.message,
      code: details?.code,
      command: details?.command,
      responseCode: details?.responseCode,
    });

    return res.status(500).json({
      success: false,
      message: "Unable to send email. Please try again.",
    });
  }
}

// Escape HTML before inserting form values into the email
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}
