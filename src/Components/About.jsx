import React, { useEffect } from "react";
import "../Styles/about.css";

const teamMembers = [
  {
    name: "Mangesh Sakhare",
    role: "Founder, Social Media Manager",
    img: "/images/person1.jpg",
  },
  {
    name: "Sonam Namde",
    role: "HOD, Graphic Designers",
    img: "/images/person2.jpg",
  },
  {
    name: "Pankaj Joshi",
    role: "HOD, Accounts",
    img: "/images/person3.jpg",
  },
  {
    name: "Sagar Bhilare",
    role: "HOD, Web Development",
    img: "/images/person2.jpg",
  },
  {
    name: "Rashmi Kharade",
    role: "HOD, Sales & Marketing",
    img: "/images/person1.jpg",
  },
];

const About = () => {
  /* ================= PARALLAX (SINGLE HANDLER) ================= */
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;

      const bg = document.querySelector(".about-bg");
      if (bg) {
        bg.style.transform = `translateY(${scrolled * 0.25}px)`;
      }

      
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ================= ABOUT CAROUSEL ================= */}
      <section className="about-hero-full">
  <div className="about-hero-inner">

    {/* TITLE */}
    <h1 className="about-hero-title">
      India’s First AI Powered
Marketing Company
<br /> <span>MALHAR DIGI INFOTECH</span>
    </h1>

    {/* IMAGE BLOCK */}
    <div className="about-hero-image">
      <div className="image-overlay">
        <p>
        Malhar Digi Infotech is an Artificial Intelligence (AI) - Powered Marketing
Company and a proud brand. 
We specialize in helping small-medium-large size businesses & companies to
create the content that clicks & generate leads that convert With Artifical
Intelligence (AI), we generate more attractive content, enhance all clients
online presence, and publish it across various distribution channels, including
social media platforms, GMB and all over the internet.
Our main mission is to empower businesses to reach their full potential by
leveraging cutting-edge digital marketing strategies and tools.
        </p>
      </div>

      <img src="/images/about.jpg" alt="AI Digital Growth" />
    </div>

  </div>
</section>


{/* ================= SERVICES SECTION ================= */}
<section className="about-text-section">
  <div className="about-text-container">
    <h2 className="about-text-title">SERVICES</h2>

    <div className="about-text-block">
      <h4>Social Media Monitoring & Analytics</h4>
      <p>
        Tracking KPIs: Monitoring key performance indicators such as engagement
        rate, follower growth, reach, impressions, and conversions.
      </p>
      <p>
        Listening Tools: Using software to track brand mentions, sentiment
        analysis, and competitive research.
      </p>
    </div>

    <div className="about-text-block">
      <h4>Influencer Marketing</h4>
      <p>
        Influencer Research: Identifying influencers who align with the brand
        and have a relevant following.
      </p>
      <p>
        Partnership Management: Negotiating contracts, developing content
        collaboration strategies, and managing campaigns with influencers.
      </p>
      <p>
        Performance Tracking: Monitoring the effectiveness of influencer
        partnerships through metrics like engagement, reach, and sales
        generated.
      </p>
    </div>

    <div className="about-text-block">
      <h4>Social Media Optimization (SMO)</h4>
      <p>
        Profile Optimization: Optimizing social media profiles for
        searchability and brand consistency (bio, profile pictures, and links).
      </p>
      <p>
        SEO Integration: Ensuring that social media content is integrated into
        overall SEO strategy, driving traffic to the website.
      </p>
    </div>
  </div>
</section>

{/* ================= WEBSITE DEVELOPMENT SECTION ================= */}
<section className="about-text-sections">
  <div className="about-text-container">
    <h2 className="about-text-title">WEBSITE DEVELOPMENT</h2>

    <p className="about-text-description">
      Malhar lnfotech offers comprehensive website development services tailored to create modern, user-centric, and high-performing websites that reflect your brand's unique identity.
    </p>

    <p className="about-text-description">
       Our team of experienced developers, designers, and strategists work collaboratively to build websites that are not only visually appealing but also optimized for usability and performance. From concept to launch, we focus on creating seamless digital experiences that engage users and drive conversions. 
    </p>

    <ul className="about-text-list">
      <li>Custom Design & Development</li>
      <li>Responsive & Mobile-First Design</li>
      <li>User Experience (UX) Focused</li>
      <li>SEO & Performance Optimization</li>
      <li>CMS Integration & Training</li>
      <li>E-commerce Solutions</li>
      <li>Analytics & Conversion Tracking</li>
      <li>Security & Maintenance</li>
    </ul>
  </div>
</section>


      <section className="why-section">
  <div className="why-container">
    {/* LEFT IMAGE AREA */}
    <div className="why-left">
      <img
        src="/images/back.jpg"
        alt="Why Choose Us"
        className="why-main-image"
      />

    
    </div>

    {/* RIGHT CONTENT */}
    <div className="why-right">
      <h2>Problem</h2>
<p>With Malhar Digi Inoftech ,
transparency is paramount.
No one can deliver the level
of work we're putting in for
you.
30% 56% 80%
Clients see no results
from their digital
</p>
      <div className="why-feature">
        <img src="/images/about1.jpg" alt="" />
        <div>
          <h4>30%</h4>
          <p>Clients see no results
from their digital
marketing campaigns.</p>
        </div>
      </div>

      <div className="why-feature">
        <img src="/images/about2.jpg" alt="" />
        <div>
          <h4>56%</h4>
          <p>Businesses have had a
negative experience with
a digital marketing
agency.</p>
        </div>
      </div>

      <div className="why-feature">
        <img src="/images/about3.jpg" alt="" />
        <div>
          <h4>80%</h4>
          <p>Digital Marketing
Agencies ask clients to
pay for annual packages
upfront & provide no
monthly plans.</p>
        </div>
      </div>
    </div>
  </div>
</section>

{/* ================= SOLUTION CONTENT SECTION ================= */}
<section className="solution-content">
  <div className="solution-inner">
    <span className="solution-tag">Solution</span>

    <div className="solution-grid">
      <div className="solution-left">
        <h2>Daily AI Powered<br />Content</h2>
      </div>

      <div className="solution-right">
        <ul>
          <li>Captivate your audience daily</li>
          <li>
Stay connected with your
audience effortlessly!</li>
          <li>
With Malhar Digi Infotech, we
ensure a steady stream of
captivating and relevant content
posted on your platforms every
single day.</li>
          <li>
Your online presence will never go
unnoticed!</li>
        </ul>
      </div>
    </div>
  </div>
</section>

{/* ================= SOLUTION GOALS ================= */}
<section className="solution-goals">
  <h2>Solution – Goals</h2>

  <div className="goals-grid">
    <div className="goal-card">
      <span>I</span>
      <h5> The Challenge: Attracting New
Customers</h5>
      <p>In today's digital age, visual content
plays a pivotal role in attracting and
engaging potential customers. If
you're struggling to captivate your
target audience with compelling
visuals, our AI-powered solution is
here to transform your digital
marketing strategy.</p>
    </div>

    <div className="goal-card">
      <span>II</span>
      <h5> Unleash Your Google My Business
Potential</h5>
      <p>Your Google My Business profile is
often the first impression potential
clients have of your practice. With
our solution, your profile will stand
out prominently on Google Search,
increasing your visibility and
credibility among potential
customers.</p>
    </div>

    <div className="goal-card">
      <span>III</span>
      <h5>Embracing the Power of AI Our</h5>
        <p>cutting-edge AI technology
enables us to create captivating
and visually appealing graphics for
your social media platforms and
Google My Business. You won't
need to appear on camera; instead,
let AI work its magic to produce
top-notch content that resonates
with your target audience.</p>
    </div>

    <div className="goal-card">
      <span>IV</span>
      <h5> Elevate Your Online Presence</h5>
      <p>
By incorporating daily AI-generated
graphic content, your online
presence will multiply effortlessly.
This will significantly enhance your
Google visibility, making it easier
for potential customers to find you
and access your services.</p>
    </div>

    <div className="goal-card">
      <span>V</span>
      <h5>Exclusive Offer for Individuals,
Local Businesses & Companies</h5>
      <p>We are extending an exclusive
opportunity for a select group of
clients in India to harness the power
of AI for major marketing results. By
joining us, you'll be part of an elite
group that has embraced
innovative AI technology for their
digital marketing needs.</p>
    </div>

    <div className="goal-card">
      <span>*</span>
      <h5>But How do I rank up on Google?</h5>
      <p>80% content is educational & 20%
content is promotional. (For your
Patients)
The number of times a Brand’s
name/ Company’s name repeats &
get published daily across all
internet platforms, helps Google
find you easily on top!
</p>
    </div>
  </div>
</section>

{/* ================= SOLUTION STEPS ================= */}
<section className="solution-steps">
  <div className="steps-container">
    <div className="steps-left">
      <h2>Solution – Steps</h2>
      <p>
        Upon transaction confirmation,
a dedicated WhatsApp Group
would be created where all the
team members will be assigned
to assist you.
Right from Graphic Designer,
Manager, Content Planner,
Publisher, everyone will be
available to assist you at your
fingertips!
A two days onboarding process
will begin.

      </p>
    </div>

    <div className="steps-right">
      <div className="step-card">
        <h6>1. Onboarding</h6>
        <p>Firstly, all your expertise
details would be asked on
your WhatsApp group! Like
is there's any specific area
of interest/ topics to focus
on within your domain.</p>
      </div>

      <div className="step-card">
        <h6>2. Content Creation & Approval</h6>
        <p>Secondly, platform access
would be asked (if we're
suppose to publish) else we
can send the edits on group
itself. (if you're publishing
ahead)</p>
      </div>

      <div className="step-card">
        <h6>3. Editing & Publishing</h6>
        <p>All the required
modifications could be
done in content. Upon
approval, the content will
be sent for edit. Following
to which, daily edit will get
published on all your said
platforms.</p>
      </div>
    </div>
  </div>
</section>


      {/* ================= TEAM SECTION ================= */}
      <section className="team-section">
        <div className="team-wrapper">
          <h2>
            About Us <span>The Team</span>
          </h2>

          <p className="team-subtitle">
            Meet our exceptional leadership team driving innovation and
            excellence at Malhar Digi Infotech.
          </p>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div className="team-card" key={index}>
                <div className="team-image">
                  <img src={member.img} alt={member.name} />
                </div>

                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      {/* ================= WHY CHOOSE US ================= */}


    </>
  );
};

export default About;
