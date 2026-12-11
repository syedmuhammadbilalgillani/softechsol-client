"use server";
import logger from "@/lib/logger";
import prisma from "@/lib/prisma";
import { getAllServicesList } from "@/constants/services";

// Email templates (keeping existing templates)
const getHREmailTemplate = (data: {
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string | null;
  service: string | null;
}) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Form Submission</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f4f4f4;
        }
        .container {
            background-color: #ffffff;
            border-radius: 8px;
            padding: 30px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .header {
            background-color: #2563eb;
            color: white;
            padding: 20px;
            border-radius: 8px 8px 0 0;
            margin: -30px -30px 30px -30px;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
        }
        .info-section {
            margin-bottom: 20px;
        }
        .info-label {
            font-weight: bold;
            color: #2563eb;
            margin-bottom: 5px;
            display: block;
        }
        .info-value {
            background-color: #f8f9fa;
            padding: 10px;
            border-radius: 4px;
            border-left: 3px solid #2563eb;
            margin-bottom: 15px;
        }
        .message-box {
            background-color: #f8f9fa;
            padding: 15px;
            border-radius: 4px;
            border-left: 3px solid #2563eb;
            margin-top: 10px;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            color: #6b7280;
            font-size: 12px;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>New Contact Form Submission</h1>
        </div>
        
        <div class="info-section">
            <span class="info-label">Name:</span>
            <div class="info-value">${data.name}</div>
        </div>

        ${
          data.company
            ? `
        <div class="info-section">
            <span class="info-label">Company / Organization:</span>
            <div class="info-value">${data.company}</div>
        </div>
        `
            : ""
        }
        
        <div class="info-section">
            <span class="info-label">Email:</span>
            <div class="info-value">${data.email}</div>
        </div>
        
        ${
          data.phone
            ? `
        <div class="info-section">
            <span class="info-label">Phone:</span>
            <div class="info-value">${data.phone}</div>
        </div>
        `
            : ""
        }
        
        ${
          data.service
            ? `
        <div class="info-section">
            <span class="info-label">Service Interest:</span>
            <div class="info-value">${data.service}</div>
        </div>
        `
            : ""
        }
        
        ${
          data.message
            ? `
        <div class="info-section">
            <span class="info-label">Message:</span>
            <div class="message-box">${data.message.replace(
              /\n/g,
              "<br>"
            )}</div>
        </div>
        `
            : ""
        }
        
        <div class="footer">
            <p>This is an automated email from the contact form.</p>
            <p>Please respond to the user at: <a href="mailto:${data.email}">${
    data.email
  }</a></p>
        </div>
    </div>
</body>
</html>
  `;
};

const getUserEmailTemplate = (data: { name: string }) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thank You for Contacting Us</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f4f4f4;
        }
        .container {
            background-color: #ffffff;
            border-radius: 8px;
            padding: 30px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
            color: white;
            padding: 30px;
            border-radius: 8px 8px 0 0;
            margin: -30px -30px 30px -30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
        }
        .content {
            margin: 20px 0;
        }
        .content p {
            margin-bottom: 15px;
            font-size: 16px;
        }
        .highlight {
            background-color: #eff6ff;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #2563eb;
            margin: 20px 0;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            color: #6b7280;
            font-size: 14px;
            text-align: center;
        }
        .footer p {
            margin: 5px 0;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Thank You, ${data.name}!</h1>
        </div>
        
        <div class="content">
            <p>Dear ${data.name},</p>
            
            <p>Thank you for reaching out to us! We have successfully received your contact form submission.</p>
            
            <div class="highlight">
                <p style="margin: 0; font-weight: bold;">What happens next?</p>
                <p style="margin: 10px 0 0 0;">Our team will review your message and get back to you as soon as possible, typically within 24-48 hours.</p>
            </div>
            
            <p>We appreciate your interest in our services and look forward to assisting you.</p>
            
            <p>If you have any urgent questions, please feel free to contact us directly.</p>
        </div>
        
        <div class="footer">
            <p><strong>Best regards,</strong></p>
            <p>SoftTech Solutions Team</p>
            <p style="margin-top: 20px; font-size: 12px;">
                This is an automated confirmation email. Please do not reply to this message.
            </p>
        </div>
    </div>
</body>
</html>
  `;
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

async function sendWithResend(message: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  idempotencyKey: string;
}): Promise<string> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    throw new Error("Resend email is not configured");
  }

  const result = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": message.idempotencyKey,
    },
    body: JSON.stringify({
      from,
      to: [message.to],
      subject: message.subject,
      html: message.html,
      ...(message.replyTo ? { reply_to: message.replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10000),
  });
  const body = await result.json();
  if (!result.ok || !body.id) {
    throw new Error(`Resend request failed (${result.status}): ${body.message || "Unknown error"}`);
  }
  return body.id;
}

// DoS protection: Maximum field lengths (must match client-side)
const MAX_FIELD_LENGTHS = {
  name: 100,
  email: 254, // RFC 5321 limit
  phone: 35,
  company: 150,
  message: 5000,
} as const;

// Verify reCAPTCHA token
async function verifyRecaptcha(token: string): Promise<{ valid: boolean; error?: string }> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  if (!secretKey) {
    console.error("[Contact Form Server] RECAPTCHA_SECRET_KEY is missing from environment variables!");
    return { valid: false, error: "reCAPTCHA is not configured on the server." };
  }

  try {
    // In development mode, allow test token bypass
    if (process.env.NODE_ENV === "development" && (token === "dev-bypass-token" || token === "test")) {
      console.log("[Contact Form Server] Dev bypass token accepted in development mode.");
      return { valid: true };
    }

    console.log("[Contact Form Server] Verifying reCAPTCHA token with Google API...");
    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `secret=${secretKey}&response=${token}`,
      }
    );

    const data = await response.json();
    console.log("[Contact Form Server] Google reCAPTCHA response:", data);

    if (data.success !== true) {
      const errCodes = Array.isArray(data["error-codes"])
        ? data["error-codes"].join(", ")
        : "verification-failed";
      console.warn("[Contact Form Server] Google reCAPTCHA verification failed! Error codes:", errCodes);

      // In local development, Google often rejects localhost with "hostname-mismatch"
      if (process.env.NODE_ENV === "development" && data["error-codes"]?.includes("hostname-mismatch")) {
        console.warn("[Contact Form Server] Allowing submission in development mode despite Google hostname-mismatch.");
        return { valid: true };
      }

      return { valid: false, error: `reCAPTCHA verification failed (${errCodes}). Please try again.` };
    }
    return { valid: true };
  } catch (error: any) {
    console.error("[Contact Form Server] reCAPTCHA verification exception:", error?.message || error);
    return { valid: false, error: `reCAPTCHA network error: ${error?.message || "Connection failed"}` };
  }
}

export const ContactAction = async (formData: FormData) => {
  const timestamp = new Date().toISOString();
  console.log(`\n================== [Contact Form Submission ${timestamp}] ==================`);

  const name = formData.get("name") as string;
  const company = formData.get("company") as string | null;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string | null;
  const message = formData.get("message") as string | null;
  const service = formData.get("service") as string | null;
  const recaptchaToken = formData.get("recaptchaToken") as string;

  console.log("[Contact Form Server] Form fields received:", {
    name,
    email,
    phone,
    company,
    service,
    hasRecaptchaToken: Boolean(recaptchaToken),
  });

  // Verify reCAPTCHA
  if (!recaptchaToken) {
    console.warn("[Contact Form Server] Submission rejected: reCAPTCHA token is missing");
    return {
      success: false,
      error: "reCAPTCHA verification is required",
    };
  }

  const recaptchaCheck = await verifyRecaptcha(recaptchaToken);
  if (!recaptchaCheck.valid) {
    console.warn(`[Contact Form Server] reCAPTCHA rejected for user email "${email}": ${recaptchaCheck.error}`);
    return {
      success: false,
      error: recaptchaCheck.error || "reCAPTCHA verification failed. Please try again.",
    };
  }

  // Basic validation
  if (!name || !email) {
    return {
      success: false,
      error: "Name and email are required",
    };
  }

  // DoS protection: Length validation
  if (name.length > MAX_FIELD_LENGTHS.name) {
    return {
      success: false,
      error: `Name must be less than ${MAX_FIELD_LENGTHS.name} characters`,
    };
  }
  if (company && company.length > MAX_FIELD_LENGTHS.company) {
    return {
      success: false,
      error: `Company must be less than ${MAX_FIELD_LENGTHS.company} characters`,
    };
  }
  if (email.length > MAX_FIELD_LENGTHS.email) {
    return {
      success: false,
      error: `Email must be less than ${MAX_FIELD_LENGTHS.email} characters`,
    };
  }
  if (phone && phone.length > MAX_FIELD_LENGTHS.phone) {
    return {
      success: false,
      error: `Phone must be less than ${MAX_FIELD_LENGTHS.phone} characters`,
    };
  }
  if (message && message.length > MAX_FIELD_LENGTHS.message) {
    return {
      success: false,
      error: `Message must be less than ${MAX_FIELD_LENGTHS.message} characters`,
    };
  }

  // DoS protection: Detect suspicious patterns
  const suspiciousPatterns = [
    /(.)\1{50,}/, // Repeated characters (e.g., "aaaaaaaa...")
    /<script|javascript:|onerror=|onload=/i, // XSS attempts
  ];

  const allFields = [name, company, email, phone, message].filter(Boolean).join(" ");
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(allFields)) {
      logger.warn("Suspicious input pattern detected", { pattern: pattern.toString() });
      return {
        success: false,
        error: "Invalid input detected. Please check your submission.",
      };
    }
  }

  // Resolve service name from static list if provided
  const serviceStr = service && service.trim() !== "" ? service.trim() : null;
  const foundService = serviceStr
    ? getAllServicesList().find((s) => s.id === serviceStr)
    : null;
  const serviceName = foundService?.title || serviceStr || null;

  const combinedNotes = [
    company?.trim() ? `Company: ${company.trim()}` : null,
    serviceName ? `Selected Service: ${serviceName}` : null,
    message?.trim() || null,
  ]
    .filter(Boolean)
    .join("\n\n");

  try {
    // Save to database with automatic sequence auto-healing if needed
    console.log("[Contact Form Server] Inserting contact inquiry into database...");
    let response;
    try {
      response = await prisma.contactUs.create({
        data: {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone?.trim() || null,
          notes: combinedNotes || null,
          service_id: null,
          status: "NEW",
        },
      });
    } catch (createErr: any) {
      // Auto-heal sequence if P2002 conflict happens on contact_id (common after manual DB imports)
      if (createErr?.code === "P2002" || String(createErr?.message).includes("contact_id")) {
        console.warn("[Contact Form Server] Sequence desync detected on contact_id. Auto-healing sequence and retrying...");
        await prisma.$executeRawUnsafe(`
          SELECT setval(
            pg_get_serial_sequence('"ContactUs"', 'contact_id'),
            COALESCE((SELECT MAX(contact_id) FROM "ContactUs"), 1)
          );
        `);
        response = await prisma.contactUs.create({
          data: {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone?.trim() || null,
            notes: combinedNotes || null,
            service_id: null,
            status: "NEW",
          },
        });
        console.log("[Contact Form Server] Auto-healed sequence successfully! New contact_id:", response.contact_id);
      } else {
        throw createErr;
      }
    }
    console.log(`[Contact Form Server] Database entry created successfully! contact_id: ${response.contact_id}`);

    const hrEmail = process.env.HR_EMAIL;
    const companyName = process.env.COMPANY_NAME || "SoftTech Solutions";

    // Prepare email data
    const emailData = {
      name: escapeHtml(name.trim()),
      company: company?.trim() ? escapeHtml(company.trim()) : null,
      email: escapeHtml(email.trim()),
      phone: phone?.trim() ? escapeHtml(phone.trim()) : null,
      message: message?.trim() ? escapeHtml(message.trim()) : null,
      service: serviceName ? escapeHtml(serviceName) : null,
    };
    
    const emailWarnings: string[] = [];

    // Notify the team and keep the inquiry saved if email delivery fails.
    try {
      if (!hrEmail) throw new Error("HR_EMAIL is not configured");
      const hrMessageId = await sendWithResend({
        to: hrEmail,
        subject: `New Contact Form Submission from ${name.trim()}`,
        html: getHREmailTemplate(emailData),
        replyTo: email.trim(),
        idempotencyKey: `contact-${response.contact_id}-team`,
      });
      logger.info(`Contact alert sent with Resend: ${hrMessageId}`);
    } catch (emailError: any) {
      console.error("[Contact Form Server] Failed to send HR email:", emailError.message || emailError);
      emailWarnings.push("Team notification could not be sent");
    }

    // Send confirmation email to user
    try {
      console.log(`[Contact Form Server] Sending confirmation email to user (${email.trim()})...`);
      const userMessageId = await sendWithResend({
        to: email.trim(),
        subject: `Thank You for Contacting ${companyName}`,
        html: getUserEmailTemplate({ name: escapeHtml(name.trim()) }),
        idempotencyKey: `contact-${response.contact_id}-confirmation`,
      });
      logger.info(`Contact confirmation sent with Resend: ${userMessageId}`);
    } catch (emailError: any) {
      console.error("[Contact Form Server] Failed to send user confirmation email:", emailError.message || emailError);
      emailWarnings.push("Confirmation email could not be sent");
    }

    console.log("================== [Contact Form Process Complete: SUCCESS] ==================\n");
    return { success: true, response, warning: emailWarnings.join("; ") || undefined };
  } catch (error: any) {
    console.error("[Contact Form Server] Fatal submission error:", error?.message || error);
    return {
      success: false,
      error: error?.message || "Failed to submit contact form. Please try again.",
    };
  }
};
