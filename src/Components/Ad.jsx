import "../Styles/ad.css";

export default function Ad() {
  return (
    <div className="ad-page">

      {/* ================= HERO / CAROUSEL ================= */}
      <section className="ad-hero">
        <div className="ad-hero-overlay">
          <h1>Ad Campaign Proposal</h1>
          <p>
           Goal: Increase brand awareness for our
Brand as a leader in our Industry.
Campaign Strategy: A two-pronged
approach utilizing social media advertising:
          </p>
        </div>
      </section>

      {/* ================= CONTENT SECTION ================= */}
      <section className="ad-content">

        {/* TITLE AREA */}
        <div className="ad-heading">
          <span className="ad-title-bg">Our Advertising Services</span>
          <h2>1. Brand Awareness Ads
(Always-On):</h2>
          <p>
            Format: Short video (15-30 seconds) with engaging visuals and
text overlays.
          </p>
        </div>

        {/* ================= BOXES ================= */}
        <div className="ad-box">
          <p className="box-intro">
            Content
          </p>
          <ul>
            <li>Address Problems with questions</li>
            <li>Introduction to Problem</li>
            <li>Consequences of Problems</li>
            <li>Introduce Brand&#39;s mission</li>
            <li>Showcase a 360-degree view of Brand&#39;s Product/
Services</li>

<li>
Emphasize our brand&#39;s unique approach for a robust
and effective</li>
<li>service delivery along with the outcome.</li>
 <li>
Include a powerful call to action (CTA): Learn More About
Our Services </li>
          </ul>
        </div>

        <div className="ad-box">
          <p className="box-intro">
           Targeting:
          </p>
          <ul>
            
            
            <li>Broad audience targeting young adults (Instagram), mid age
people (Facebook), all audiences on Youtube &amp;
professionals in leadership
positions (LinkedIn) and HR personnel across various
industries.
</li>
<li>Frequency:
Run consistently across all major social media platforms
(Facebook, LinkedIn, Instagram, etc.) for maximum reach and
brand recall.</li>
          </ul>
        </div>

        <div className="ad-box">
          <p className="box-intro">
            BENEFITS:
          </p>
          <ul>
            <li>Creates a strong brand image
associated with leadership
development and mental well
being across all age groups.</li>
            <li>Subtly positions our brand as
the &quot;go-to&quot; solution
when individuals or
organizations face challenges/
queries.</li>
            <li>

Generates brand awareness
and familiarity for future
marketing initiatives.</li>
          </ul>
        </div>

        <div className="ad-box">
          <p className="box-intro">
           OPINION
          </p>
          <ul>
            
            <li>With this we would be creating a
Our brand image in
subconscious minds of viewers
so that whenever in the
upcoming time, they come up
with any queries/ challenges
that our product/ services
address, the first thing
they&#39;ll think about is our
Brand &amp; our solution to
their problems!</li>
          </ul>
        </div>

      </section>


     

      {/* ================= CAMPAIGN CONTENT ================= */}
      <section className="ad-campaign">

        {/* BLOCK 1 */}
        <div className="campaign-row">
          <div className="campaign-text">
            <h2> 2. Lead Generation Ads
(Campaign-Based):</h2>

            <p className="small-text">
             Format: Short video ads (15-20 seconds) or image ads with
clear messaging.
            </p>
            <p className="small">
              CONTENT :
            </p>
            <ul>
              <li>Promote specific upcoming events,
workshops, webinars, Product or
Service.

</li>
              <li>Highlight the benefits or Provide
FREE PDF/ Document:</li>
              <li>Include a strong CTA with a sense of
urgency, Download Now with a link
to the registration page</li>
            </ul>
            
          </div>

          <div className="campaign-image">
            <img src="/images/ad1.jpg" alt="Campaign Ads" />
          </div>
        </div>

        {/* BLOCK 2 (REVERSED) */}
        <div className="campaign-row reverse">
          <div className="campaign-image">
            <img src="/images/ad2.jpg" alt="Benefits" />
          </div>

          <div className="campaign-text">
            <p className="small">
              BENEFITS :
            </p>
            <ul>
              <li>Drives leads and registrations for
your Brand.

</li>
              <li>Converts brand awareness into
tangible interest and action.</li>
              <li>Creates a sense of community
and engagement with potential
clients</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= DETAILED INFO ================= */}
      <section className="ad-details">

  {/* ===== TAG (ABOVE BOTH) ===== */}
  <div className="detail-header">
    <span className="detail-tag">STARTING MINIMUM BUDGET:</span>
  </div>

  {/* ===== SIDE BY SIDE BLOCKS ===== */}
  <div className="detail-grid">

    {/* LEFT */}
    <div className="detail-block">
      <p className="detail-line">Brand Awareness Ads (Always-On)</p>
      <ul>
        <li>Facebook &amp; Instagram – Rs. 200 per day</li>
        <li>LinkedIn – ₹500/day</li>
        <li>YouTube – ₹150/day</li>
      </ul>
    </div>

    {/* RIGHT */}
    <div className="detail-block">
      <p className="detail-line"> Lead Generation Ads (Campaign-Based):</p>
      <ul>
        <li>Facebook &amp; Instagram – Rs. 500 per day</li>
        <li>LinkedIn – ₹500/day</li>
        <li>YouTube – ₹150/day</li>
      </ul>
    </div>

  </div>

  {/* ===== ADDITIONAL CONSIDERATIONS ===== */}
   <span className="detail-tag">ADDITIONAL CONSIDERATIONS:</span>
  <div className="detail-block">
   
    <ul>
      <li>Develop a consistent visual style for all ad creatives that aligns with your brand’s identity.</li>
      <li>Utilize high-quality visuals and engaging storytelling within the ads.</li>
      <li>Track campaign performance through social media analytics to optimize targeting and messaging.</li>
      <li>Consider incorporating retargeting campaigns to re-engage users who have previously interacted with your brand.</li>
    </ul>
  </div>

</section>



    </div>
  );
}
