import "../Styles/hiring.css";

export default function Hiring() {
  return (
    <div className="hiring-page">
      {/* ================= HERO ================= */}
      <section className="hiring-hero">
        <div className="hero-overlay">
          <h1>Sales & Marketing Field Executive (Pune)</h1>
        </div>
      </section>

      {/* ================= ICON CARDS ================= */}
      <section className="icon-cards">
  <div className="cards-wrapper">
    <div className="icon-card bg-digital">
      <img src="/icons/media.png" alt="Digital Marketing" />
      <h4>Digital Marketing</h4>
    </div>

    <div className="icon-card bg-seo">
      <img src="/icons/seo.png" alt="SEO" />
      <h4>SEO</h4>
    </div>

    <div className="icon-card bg-branding">
      <img src="/icons/brand.png" alt="Branding" />
      <h4>Branding</h4>
    </div>

    <div className="icon-card bg-website">
      <img src="/icons/website.png" alt="Website Design" />
      <h4>Website Design</h4>
    </div>

    <div className="icon-card bg-performance">
      <img src="/icons/p.png" alt="Performance Marketing" />
      <h4>Performance Marketing</h4>
    </div>
  </div>
</section>



      {/* ================= IMAGE + TEXT ================= */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-image">
            <img src="/images/join1.jpg" alt="Hiring" />
          </div>

          <div className="about-text">
            <h3>Join Our Team</h3>
            <p>
              We are looking for an energetic and result-oriented Sales & Marketing
              Field Executive with strong local market knowledge of Pune, capable
              of daily field visits, market research, and business lead generation.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      {/* ================= JOB DETAILS ================= */}
<section className="job-section">
  <div className="job-container">
    {/* LEFT COLUMN */}
    <div className="job-col">
      <h6>What We Offer</h6>
      <ul>
        <li>Fixed salary + performance-based incentives</li>
        <li>Growth opportunities in digital marketing domain</li>
        <li>Supportive & performance-focused work culture</li>
        <li>Hands-on exposure with real business clients</li>
      </ul>

      <div className="job-gap"></div>

      <h6>Responsibilities</h6>
      <ul>
        <li>Daily on-field market visits across Pune</li>
        <li>Identify and approach potential business clients</li>
        <li>Promote digital marketing, branding & website services</li>
        <li>Conduct market research & competitor analysis</li>
        <li>Lead generation, follow-ups & deal closures</li>
        <li>Maintain daily activity & sales reports</li>
        <li>Coordinate with internal marketing & support teams</li>
      </ul>
    </div>

    {/* RIGHT COLUMN */}
    <div className="job-col">
      
      <h6>Required Skills & Eligibility</h6>
      <ul>
        


        <li>Two-wheeler mandatory with valid driving license</li>
        <li>Good knowledge of Pune commercial & business zones</li>
        <li>Strong communication & convincing skills</li>
        <li>Experience in field sales / marketing preferred</li>
        <li>Basic understanding of digital marketing services</li>
        <li>Self-motivated, target-driven & disciplined</li>
      </ul>

      <div className="job-gap"></div>

      <h6>Experience</h6>
      <ul>
        <li>Fresher with strong field confidence</li>
        <li>1–3 years experience in field sales / marketing</li>

        
      </ul>
    </div>
  </div>

  {/* BOTTOM INFO (KEEP – WITH BACKGROUND) */}
  <div className="job-footer">
    <p>
      Gender: Male / Female (Two-wheeler mandatory) &nbsp; | &nbsp;
      Job Type: Full-Time &nbsp; | &nbsp;
      Location: Pune (Field + Office work)
    </p>
    <p>
      Role overview focused on sales execution, client acquisition, and
      business growth.
    </p>
  </div>
</section>

{/* ================= INFOGRAPHIC SECTION ================= */}
{/* ================= INFOGRAPHIC SECTION ================= */}
<section className="hiring-infographic">
  <div className="infographic-overlay">

    {/* TITLE AREA */}
    <div className="infographic-header">
      <h2>We Are Hiring <span>VIDEO EDITOR</span></h2>
     
    </div>

    {/* BOXES */}
    <div className="infographic-container">

       <div className="info-box">
        <div className="info-icon">
          <img src="/icons/E.png" alt="Service Promotion" />
        </div>
        <div className="info-text">
          <span className="step">01</span>
          <h4>Responsibilities</h4>
          <p>Work closely with content & marketing team Maintain brand style & visual consistency.</p>
          <p>Add transitions, text animations, music & color grading.</p>
          <p>Create Instagram Reels, YouTube videos, Ads creatives.</p>
          <p>Edit promotional, reel, short-form & long-form videos.</p>
        </div>
      </div>

      <div className="info-box">
        <div className="info-icon">
          <img src="/icons/R.png" alt="Market Research" />
        </div>
        <div className="info-text">
          <span className="step">02</span>
          <h4>Skills Required</h4>
          <p>Adobe Premiere Pro / After Effects / CapCut.</p>
           <p>
Basic motion graphics knowledge.</p>
            <p>Creativity & storytelling skills.</p>
        </div>
      </div>

      <div className="info-box">
        <div className="info-icon">
          <img src="/icons/C.png" alt="Client Interaction" />
        </div>
        <div className="info-text">
          <span className="step">03</span>
          <h4>Experience</h4>
          <p>Fresher / Intern / 0-2 years

Portfolio preferred</p>
        </div>
      </div>

     


    </div>
  </div>
</section>



    </div>
  );
}
