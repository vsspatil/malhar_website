import { useState } from "react";
import "../Styles/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  // ✅ Regex validations
  const phoneRegex = /^[0-9]{10}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ================= RESET FORM =================
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    });
    setShowPopup(false);
  };

  // ================= SUBMIT =================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.message
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (!phoneRegex.test(formData.phone)) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    setShowPopup(true);
  };

  // ================= WHATSAPP =================
  const sendWhatsApp = () => {
    const msg = `Hello,
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Message: ${formData.message}`;

    // ✅ WhatsApp number: 9762628065
    window.open(
      `https://wa.me/919762628065?text=${encodeURIComponent(msg)}`,
      "_blank"
    );

    resetForm();
  };

  // ================= EMAIL =================
  const sendEmail = () => {
    const subject = "Contact Form Enquiry";
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Message: ${formData.message}
    `;

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      // 📱 Mobile mail app
      window.location.href = `mailto:services@malharinfotech.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    } else {
      // 💻 Gmail web
      const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=services@malharinfotech.com&su=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      window.open(gmailURL, "_blank");
    }

    resetForm();
  };

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <div className="hero-title-box">
            <p>We’d love to hear from you</p>
            <h1>Contact Us</h1>
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section className="contact-section">
        <div className="contact-grid">

          {/* LEFT INFO */}
          <div className="contact-info">
            <div className="info-card">
              <div className="icon-box">
                <img src="/icons/location.png" alt="" />
              </div>
              <h3>Visit Our Office</h3>
              <p>
                Pune, 331, Shreeyash, Mayuresh Hsg. Soc. Katraj,
                Pune, Maharashtra, India
              </p>
              <p>
                Plot no 279, Sector no 23, Juinagar West,
                Navi Mumbai – 400705
              </p>
            </div>

            <div className="info-card">
              <div className="icon-box">
                <img src="/icons/mail.png" alt="" />
              </div>
              <h3>Send Email</h3>
              <p>services@malharinfotech.com</p>
              <p>malhardigiinfotech@gmail.com</p>
            </div>

            <div className="info-card">
              <div className="icon-box">
                <img src="/icons/call.png" alt="" />
              </div>
              <h3>Make a Call</h3>
              <p>+91 9762628065</p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Drop Your Message</h2>

            <div className="form-grid">
              <input
                name="name"
                placeholder="Your Name *"
                value={formData.name}
                onChange={handleChange}
              />

              <input
                name="email"
                type="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleChange}
              />

              <input
                name="phone"
                placeholder="Phone *"
                maxLength="10"
                value={formData.phone}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^[0-9]*$/.test(value)) {
                    setFormData({ ...formData, phone: value });
                  }
                }}
              />

              <input
                name="service"
                placeholder="Service"
                value={formData.service}
                onChange={handleChange}
              />
            </div>

            <textarea
              name="message"
              placeholder="Message *"
              rows="5"
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* ===== GOOGLE MAP ===== */}
      <section className="map-section">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m26!1m12!1m3!1d6296327.08268563!2d72.65161670000003!3d20.78920070000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m11!3e6!4m3!3m2!1d19.875754!2d75.3393195!4m5!1s0x3bc2eb7500349bed%3A0x64470ff70ec40292!2sMalhar%20Infotech%2C%20Sulai%20complex%2C%20Mohammed%20Wadi%2C%20Pune%2C%20Maharashtra%20411060!3m2!1d18.4745217!2d73.92406489999999!5e1!3m2!1sen!2sin!4v1767970008612!5m2!1sen!2sin"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      
      {/* ===== POPUP ===== */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h3>Send via</h3>
            <button className="whatsapp" onClick={sendWhatsApp}>
              WhatsApp
            </button>
            <button className="email" onClick={sendEmail}>
              Email
            </button>
            <button className="cancel" onClick={() => setShowPopup(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Contact;
