// Home.tsx
import React from "react";
import AnimatedReviews from "../AnimatedReviews";
import TransformationShowcase from "../TransformationShowcase";

const Home: React.FC = () => {
  return (
    <>
 <section className="hero">
  <div className="hero-content">
    <h1>
      HELPING YOU LOSE WEIGHT <br /> THE HEALTHY, SUSTAINABLE WAY
    </h1>

    <p>
      At Coach Amyra, we help busy men and women lose weight without starvation,
      extreme dieting, or unrealistic promises. Our coaching focuses on the right
      mindset, healthy habits, and practical eating methods that fit into your
      everyday life — so you can achieve results you can actually maintain.
    </p>

    <a href="/programs" className="hero-btn">
  JOIN THE PROGRAM
</a>


    <div className="rating">
     
      
     <AnimatedReviews />


    </div>
  </div>

  <div className="hero-images">
    <TransformationShowcase />
  </div>
</section>
<section className="achievements-section">
  <div className="achievements-container">
 <div className="achievements-text">
  <h2>Your Achievements with <span className="highlight">Coach Amyra</span></h2>
  <p>
    Transform your life with <span className="highlight">healthy</span>, <span className="highlight">sustainable</span> weight loss that fits your <span className="highlight">lifestyle</span>.
  </p>
  <p className="achievements-subtitle">
    Join our <span className="highlight">coaching programs</span> and start your <span className="highlight">transformation</span> today.
  </p>
</div>


    <div className="achievements-grid">
      
      <div className="achievement-card">
        <h3>Sustainable Weight Loss</h3>
        <p>Lose weight without starving while building healthy habits.</p>
      </div>

      <div className="achievement-card">
        <h3>Better Eating Habits</h3>
        <p>Learn to enjoy foods you already know while staying in control.</p>
      </div>

      <div className="achievement-card">
        <h3>Confidence & Self-Discipline</h3>
        <p>Improve mindset, motivation, and long-term self-discipline.</p>
      </div>

      <div className="achievement-card">
        <h3>Long-Term Results</h3>
        <p>Maintain your results and enjoy a healthier lifestyle for life.</p>
      </div>
    </div>
  </div>
</section>

<section className="who-we-are">
  <div className="who-we-are-wrapper">

    {/* LEFT CONTENT */}
    <div className="who-we-are-content">
      <h2>WHO WE ARE</h2>

      <p>
        We are a team of experienced coaches, support staff, and wellness advocates led by Coach Amyra.
        Our approach is calm, supportive, and encouraging — ensuring every client feels guided, not pressured.
      </p>

      <p>
        We understand that weight loss is not just about food. It involves emotions, habits, mindset,
        and lifestyle. That’s why we focus on building healthy routines that work in real life.
      </p>

      <p>
        Whether you are just starting your journey or struggling to stay consistent,
        we are here to support you every step of the way.
      </p>
    </div>

    {/* RIGHT QUOTE */}
    <div className="who-we-are-quote">
      <span className="quote-icon">“</span>
      <div className="quote-line"></div>

      <p className="quote-text">
        Sustainable weight loss isn’t built on pressure.
        It’s built on patience, support, and consistency.
      </p>

      <span className="quote-author">— Coach Amyra</span>
    </div>

  </div>
</section>
<section className="what-we-do">
  <div className="what-we-do-wrapper">

    {/* LEFT TEXT */}
    <div className="what-we-do-text">
      <h2>WHAT WE DO</h2>

      <p className="intro">
        We provide structured online weight loss coaching designed to fit into your real life —
        without starvation, pressure, or extreme rules.
      </p>

      <p className="closing">
        Our programs help you lose weight sustainably while building habits you can maintain long-term.
      </p>

      <a href="/programs" className="primary-btn">View Our Programs</a>
    </div>

    {/* RIGHT ICON GRID */}
    <div className="what-we-do-grid">
      <div className="focus-card">
        <span>🧠</span>
        <p>Mindset Transformation</p>
      </div>

      <div className="focus-card">
        <span>🔁</span>
        <p>Habit Building</p>
      </div>

      <div className="focus-card">
        <span>🍽️</span>
        <p>Portion Control</p>
      </div>

      <div className="focus-card">
        <span>🥗</span>
        <p>Balanced Eating</p>
      </div>

      <div className="focus-card">
        <span>🤝</span>
        <p>Accountability & Support</p>
      </div>

      <div className="focus-card">
        <span>📋</span>
        <p>Personalized Meal Plans</p>
      </div>
    </div>

  </div>
</section>

<section className="why-choose">
  <div className="why-choose-wrapper">

    <h2>WHY CHOOSE COACH AMYRA</h2>
    <p className="why-subtext">
      Our coaching is built around sustainability, discipline, and real-life results —
      without pressure, starvation, or unrealistic expectations.
    </p>

    <div className="why-grid">
      <div className="why-card">
        
        <h4>No Starvation Diets</h4>
        <p>Lose weight without extreme restrictions or unhealthy dieting.</p>
      </div>

      <div className="why-card">
        
        <h4>Eat Your Regular Meals</h4>
        <p>Enjoy familiar foods with proper portion control and balance.</p>
      </div>

      <div className="why-card">
        
        <h4>Affordable Meal Plans</h4>
        <p>Realistic meal plans designed around accessible local foods.</p>
      </div>

      <div className="why-card">
        
        <h4>Mindset & Discipline</h4>
        <p>Build mental strength and habits that last beyond the program.</p>
      </div>

      <div className="why-card">
        
        <h4>Proven Results</h4>
        <p>Thousands of success stories backed by real client testimonials.</p>
      </div>

      <div className="why-card">
        
        <h4>Accountability & Support</h4>
        <p>Consistent guidance to keep you motivated and on track.</p>
      </div>
    </div>

  </div>
</section>





    </>
  );
};

export default Home;
