// Home.tsx
import React from "react";
import Gallary from "../Gallary";
import { useEffect } from "react";



import {
  Salad,
  Brain,
  TrendingDown,
  HeartHandshake,
  Wallet,
  Utensils
} from "lucide-react";
import { UserCheck, Stethoscope } from "lucide-react";



const Home: React.FC = () => {
    useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [])
  return (
    <>
<section className="hero">
  <div className="hero-overlay"></div>

  <div className="hero-content">
<h1>
  <span>Transform</span> Your Body.<br />
  Build Confidence.<br />
  Live Stronger <span className="muted">with Amyra</span>
</h1>



    <p>
      A sustainable weight‑loss program for busy men and women with
      no starvation, no extreme dieting, no false promises.
    </p>
<div className="hero-trust">
  <span>✔ Personal transformations</span>
  <span>✔ Real participant results</span>
  <span>✔ Coach-guided programs</span>
  <span>✔ Busy-friendly structure</span>
</div>





    <div className="hero-cta">
      <a href="/programs" className="hero-btn primary">
        Start Your Transformation →
      </a>
   
   <a href="https://selar.com/standardprogram"className="hero-btn secondary" >
  <strong>Click Here To Join → </strong>
</a>
    </div>
  </div>
<div className="hero-bg">
  <img
    className="hero-img desktop"
    src="/images/herocoach.jpeg"
    alt="Hero coach"
  />

  {/* Mobile: Light */}
  <img
    className="hero-img mobile mobile-light"
    src="/images/confidence-light.png"
    alt="Gain Confidence"
  />

  {/* Mobile: Dark */}
  <img
    className="hero-img mobile mobile-dark"
    src="/images/confidence.png"
    alt="Gain Confidence"
  />
</div>
</section>

<section className="who-we-are animate-on-scroll">
  <div className="who-we-are-wrapper">

    <div className="who-we-are-quote reveal">
      <blockquote className="quote-text">
        Coach Amyra helps you build healthy habits and routines that last.
        <br /><span className="highlight">
          You get consistent, supportive coaching every step of the way.
        </span>
      </blockquote>

    </div>

    <div className="who-we-are-content reveal">
      <p>Led by Coach Amyra, we are a supportive team of coaches and wellness experts helping you lose weight without pressure.
        We focus on real-life habits, mindset, and sustainable routines — not quick fixes.
      Wherever you are in your journey, we’re here to keep you consistent and moving forward.</p>
    </div>

  </div>
  
      <a href="/programs" className="program-cta">
        Start your journey ➜
      </a>

  <div className="image-grid">
    <img className="reveal" src="/images/IMG-20251216-WA0072.jpg" alt="Coach Amyra client transformation" />
    <img className="reveal" src="/images/IMG-20251216-WA0050.jpg" alt="Healthy lifestyle coaching" />
    <img className="reveal" src="/images/IMG-20251216-WA0059.jpg" alt="Weight loss coaching success" />
  </div>
</section>

<section className="achievements-section">
  <div className="achievements-container">
 <div className="achievements-text">
<h2>Real Transformations with Coach Amyra</h2>

<p className="coach-message">
  Step into a healthier, more confident you with <span className="highlight3">practical</span> and <span className="highlight3">sustainable</span>
   weight loss guided by <span className="highlight3">Coach Amyra</span>.
  Lose weight without starvation or extreme dieting and achieve smart, lasting results that fit your lifestyle.
</p>

<p className="coach-proof">
  Enjoy your favourite local meals while learning discipline, mastering portion control, and building habits that truly stick.
  This is a proven system backed by real client transformations, personal accountability, and continuous support.
</p>

<a href="/programs" className="achievement-btn">Explore Programs</a>



 </div>
  </div>
 <div className="achievements-container2">
<div className="achievements-image-section">
  <div className="coach-ceo">
    <img src="/images/ceo-bg.png" alt="ceo background" />
  </div>

  <div className="center-image">
    <img src="/images/coachA.png" alt="With Coach Amyra" />
  </div>
</div>


<div className="achievements-right">



<div className="achievement-card">
  <h3>Healthy Weight Loss</h3>
  <p>Lose weight safely while building strong habits that support your long-term health and daily well-being.</p>
</div>

<div className="achievement-card">
  <h3>Smart Food Choices</h3>
  <p>Enjoy your favorite foods without guilt or cravings while taking full control of your eating habits.</p>
</div>

<div className="achievement-card">
  <h3>More Confidence</h3>
  <p>Build self-belief, strengthen your mindset, and stay motivated to overcome everyday challenges.</p>
</div>

<div className="achievement-card">
  <h3>Lasting Life Results</h3>
  <p>Maintain your progress and continue living a healthier, more vibrant life long after the program.</p>
</div>




  </div>
  </div>
</section>
<section className="why-choose">
  <div className="why-choose-wrapper">

<div className="why-choose-us-text">
  <h2>What Sets Coach Amyra Apart</h2>
  <p className="why-subtext">
    Our coaching focuses on
    <span className="highlight2"> sustainable weight loss</span>,
    <span className="highlight2"> daily discipline</span>, and
    <span className="highlight2"> results you can actually maintain</span>,
    so you can succeed without pressure, starvation, or unrealistic rules.
  </p>
</div>


    <div className="why-grid">

      <div className="why-card">
        <Salad className="why-icon" />
        <h4>No Starvation Diets</h4>
    <p>
  Lose weight while eating balanced, familiar meals without extreme restrictions.
</p>

      </div>
      <div className="why-card">
  <Stethoscope className="why-icon" />
  <h4>Health Comes First</h4>
  <p>
    Improve energy, digestion, and overall wellness while working toward your ideal weight.
  </p>
</div>


      <div className="why-card">
        <Utensils className="why-icon" />
        <h4>Eat Your Regular Meals</h4>
        <p>
          Enjoy the foods you already know with proper portions and structure.
        </p>
      </div>

      <div className="why-card">
        <Wallet className="why-icon" />
        <h4>Affordable Meal Plans</h4>
       <p>
      Realistic plans built around accessible local foods with no expensive diets.
    </p>
      </div>

      <div className="why-card">
        <Brain className="why-icon" />
        <h4>Mindset & Discipline</h4>
        <p>
          Build habits, consistency, and self-control that last beyond the program.
        </p>
      </div>

      <div className="why-card">
        <TrendingDown className="why-icon" />
        <h4>Proven Sustainable Results</h4>
        <p>
          Visible progress backed by structure, accountability, and experience.
        </p>
      </div>

      <div className="why-card">
        <HeartHandshake className="why-icon" />
        <h4>Accountability & Support</h4>
      <p>
  You’re never alone with constant guidance to keep you motivated and on track.
</p>

      </div>
      <div className="why-card">
  <UserCheck className="why-icon" />
  <h4>Personalized to You</h4>
  <p>
    Your plan is tailored to your body, lifestyle, and goals, not a one-size-fits-all routine.
  </p>
</div>


    </div>

  </div>
</section>




<section className="what-we-do">
  <div className="what-we-do-wrapper">

  
  <div className="what-we-do-text">
<div>
  <h2>Real Results You Can See</h2>
</div>

<div>
  <p className="intro">
    <span className="highlight">Before-and-after transformations</span> from real people who trusted Coach Amyra
    with their weight-loss journey.
    No filters. No fake promises. Just visible, undeniable change.
  </p>

  <p className="closing">
    Every image in this section shows
    <span className="highlight"> real fat loss</span>,
    <span className="highlight"> improved body shape</span>, and
    <span className="highlight"> growing confidence</span>.
    These results come from following our programs consistently —
    proof that when you do the work, the results follow.
  </p>

  <a href="/programs" className="primary-btn">View Our Programs</a>
</div>
</div>

  </div>
 <div className="what-we-do-images">
  

 

 <Gallary /> 
</div>





   
</section>






    </>
  );
};

export default Home;
