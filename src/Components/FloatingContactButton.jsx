import React, { useState } from "react";
import "../Styles/FloatingContactButton.css";


export default function FloatingContactButton() {
  const [open, setOpen] = useState(false);

  const whatsappNumber = "9762628065";
  const emailId = "services@malharinfotech.com";

  return (
    <div className="floating-wrapper">

      {/* EXPANDED ICONS */}
      {open && (
        <div className="floating-icons">

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="icon whatsapp"
            aria-label="Chat on WhatsApp"
          >
            <img src="/icons/whatsapp.png" alt="WhatsApp" />
          </a>

          {/* Email */}
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="icon email"
            aria-label="Send Email"
          >
            <img src="/icons/email.png" alt="Email" />
          </a>

          {/* Close Button */}
          <button
            className="icon close"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            <img src="/icons/close.png" alt="Close" />
          </button>

        </div>
      )}

      {/* MAIN FLOATING BUTTON */}
      <button
        className="floating-btn"
        onClick={() => setOpen(!open)}
        aria-label="Open Contact Options"
      >
        <img src="/icons/chat.png" alt="Chat" />
      </button>

    </div>
  );
}
