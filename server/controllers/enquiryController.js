const Enquiry = require("../models/Enquiry");
const nodemailer = require("nodemailer");

const enquiryRecipient = process.env.ENQUIRY_TO_EMAIL || "itzsaeed046@gmail.com";

const escapeHtml = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const sendEnquiryEmail = async ({ name, email, message }) => {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");

  if (!gmailUser || !gmailPassword || gmailPassword === "your-gmail-app-password") {
    throw new Error(
      "Gmail App Password is not configured. Add a real Gmail App Password in server/.env as GMAIL_APP_PASSWORD."
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailPassword,
    },
  });

  await transporter.sendMail({
    from: `"WashMyRide Enquiry" <${gmailUser}>`,
    to: enquiryRecipient,
    replyTo: email,
    subject: `New enquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <h2>New WashMyRide Enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>
    `,
  });
};

const addEnquiry = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "name, email, and message are required",
      });
    }

    const enquiry = await Enquiry.create({ name, email, message });
    let emailSent = true;

    try {
      await sendEnquiryEmail({ name, email, message });
    } catch (emailError) {
      emailSent = false;
      console.error("Enquiry saved, but email notification failed:", emailError.message);
    }

    return res.status(201).json({
      success: true,
      message: emailSent
        ? "Message sent successfully!"
        : "Message saved successfully. Email notification is not configured.",
      emailSent,
      data: enquiry,
    });
  } catch (error) {
    console.error("Enquiry submission failed:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to submit enquiry",
      error: error.message,
    });
  }
};

const getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch enquiries",
      error: error.message,
    });
  }
};

module.exports = { addEnquiry, getEnquiries };
