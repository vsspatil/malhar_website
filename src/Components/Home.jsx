import React from "react";
import "../Styles/carousel.css";
import "../Styles/home.css";
import Testimonials from "./Testimonials";
import { Link } from "react-router-dom";


const Home = () => {
  return (
    <>
      {/* ================= CAROUSEL / HERO ================= */}
      <section className="hero">

        <div className="hero-content">
  <div className="hero-left">
    <h1>
      Innovate <br />
      <span>Transform. Succeed.</span>
    </h1>

    <Link to="/Ad">
      <button className="hero-btn">Our Proposal</button>
    </Link>
  </div>

  <div className="hero-right"></div>
</div>

      </section>

      {/* ================= HOME CONTENT ================= */}
      <div className="home">

        {/* ================= SECTION 1 ================= */}
        <section className="info-section">
          <div className="info-container">
            <div className="info-image">
  <div className="info-badge">Introduction</div>

  <img src="/images/digital.jpg" alt="Information" />
</div>


            <div className="info">
              <h2>
                Help you succeed by
providing with innovative
{" "}
              
                <span className="red">and effective solutions.</span>
              </h2>

              <p>
                Malhar lnfotech is a Digital Marketing Company. We specialize in helping medium-large size businesses to create the content that clicks & generate leads that convert. With Artificial Intelligence (Al), we generate more attractive content, enhance all clients on line presence, and publish it across various distribution channels, including social media platforms, Google My Business (GMB) and all over the internet. 
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2 ================= */}
        <section className="who-section">
          <h2 className="section-title">Who We Are ?</h2>

         <div
  className="who-bg1"
  style={{ backgroundImage: `url("/images/carousel.jpg")` }}
>

           <div className="who-overlay">
  <div className="who-content">

    <p className="who-intro">
      <strong> Malhar lnfotech</strong>  is a dynamic and innovative digital marketing company dedicated to transforming the online presence of businesses across various industries. We are a team of passionate digital marketing experts who believe in the power of the internet to drive business growth and success. 
    </p>

    <h4 className="who-subtitle">Our Identity</h4>
    <ul>
      <li>
        <strong>Experts in Digital Marketing:</strong> With years of experience
        and a deep understanding of the digital landscape, we craft tailored
        marketing strategies that meet the unique needs of our clients.
      </li>
      <li>
        <strong>Innovators and Problem Solvers:</strong> We embrace creativity
        and innovation to develop cutting-edge solutions that solve complex
        marketing challenges and deliver outstanding results.
      </li>
      <li>
        <strong>Client-Centric Approach:</strong> Our clients are at the heart
        of everything we do. We prioritize their goals and work collaboratively
        to achieve their vision.
      </li>
    </ul>

    <h4 className="who-subtitle">Our Core Values</h4>
    <ul>
      <li><strong>Integrity:</strong> Honesty and transparency in all we do.</li>
      <li><strong>Excellence:</strong> Striving for the best possible outcomes.</li>
      <li><strong>Innovation:</strong> Embracing new ideas and technologies.</li>
      <li><strong>Collaboration:</strong> Teamwork with clients and partners.</li>
    </ul>

    

  </div>
</div>

          </div>
        </section>

        {/* ================= SECTION 3 ================= */}
        <section className="mission-wrapper">
          <div className="mission-box">
            <div className="mission-title">
              <span>Our Mission</span>
            </div>

            <h2>
              We want to make a{" "}
              <span className="red">revolutionary impact</span>{" "}
              on the world of business  
            </h2>

            <p>
             To empower businesses to succeed in the digital era
through customized, data-driven marketing strategies
that deliver measurable results and foster growth.
Focusing on a select range of services, enabling us to
deliver unparalleled expertise and results. Our
dedicated approach ensures that we give our all to
every campaign we undertake, providing you with
outstanding outcomes


https://flairlist.com/
            </p>
          </div>
        </section>

        {/* ================= SECTION 4 ================= */}
        <section className="clients-section">
          <h2>Valuable Clients</h2>

          <div className="clients-grid">
            <img src="/images/1.jpeg" alt="client" />
             <img src="/images/2.jpeg" alt="client" />
              <img src="/images/3.jpeg" alt="client" />
               <img src="/images/4.jpeg" alt="client" />

                <img src="/images/5.jpeg" alt="client" />
                 <img src="/images/6.jpeg" alt="client" />
                  <img src="/images/7.jpeg" alt="client" />
                   <img src="/images/8.jpeg" alt="client" />
                    <img src="/images/9.jpeg" alt="client" />

                     <img src="/images/10.jpeg" alt="client" />
                      <img src="/images/11.jpeg" alt="client" />
                       <img src="/images/12.jpeg" alt="client" />
                        <img src="/images/13.jpeg" alt="client" />
                         <img src="/images/14.jpeg" alt="client" />
                          <img src="/images/15.jpeg" alt="client" />
                           <img src="/images/16.jpeg" alt="client" />
                            <img src="/images/17.jpeg" alt="client" />
                             <img src="/images/18.jpeg" alt="client" />
                              <img src="/images/19.jpeg" alt="client" />
                              <img src="/images/20.jpeg" alt="client" />
                              <img src="/images/21.jpeg" alt="client" />

                              <img src="/images/jbjm.png" alt="client" />
                              <img src="/images/PTF.png" alt="client" />
                              <img src="/images/trip.avif" alt="client" />


          </div>
        </section>

      </div>
      <Testimonials />
    </>
  );
};

export default Home;
