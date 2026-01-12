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
    AMYRA: TRANSFORM YOUR BODY <br />
    BOOST YOUR CONFIDENCE,  <br />LIVE YOUR BEST LIFE
  </h1>

    <p>
      At Coach Amyra, we help busy men and women lose weight without starvation,
      extreme dieting, or unrealistic promises.
    </p>

    <a href="/programs" className="hero-btn">
  JOIN THE PROGRAM &#10140;
</a>




  

  </div>
    <div className="hero-bg">
        <img src="/images/hero2.png" alt="Hero image 2" />
 <img src="/images/hero.png" alt="Hero image 1" />
  <img src="/images/hero3.png" alt="Hero image 3" />

 
</div>

  {/* <div className="hero-images">
    
  </div> */}
  
</section>
<section className="who-we-are animate-on-scroll">
  <div className="who-we-are-wrapper">

    <div className="who-we-are-quote reveal">
      <blockquote className="quote-text">
        Coach Amyra helps you build healthy habits and routines that last.
        <span className="highlight">
          You get consistent, supportive coaching every step of the way.
        </span>
      </blockquote>

      <a href="/programs" className="program-cta">
        Start your journey ➜
      </a>
    </div>

    <div className="who-we-are-content reveal">
      <p>Led by Coach Amyra, we are a supportive team of coaches and wellness experts helping you lose weight without pressure.</p>
      <p>We focus on real-life habits, mindset, and sustainable routines — not quick fixes.</p>
      <p>Wherever you are in your journey, we’re here to keep you consistent and moving forward.</p>
    </div>

  </div>

  <div className="image-grid">
    <img className="reveal" src="/images/IMG-20251216-WA0072.jpg" alt="Coach Amyra client transformation" />
    <img className="reveal" src="/images/IMG-20251216-WA0050.jpg" alt="Healthy lifestyle coaching" />
    <img className="reveal" src="/images/IMG-20251216-WA0059.jpg" alt="Weight loss coaching success" />
  </div>
</section>

<section className="achievements-section">
  <div className="achievements-container">
 <div className="achievements-text">
<h2>Your Results with Coach Amyra</h2>

<p className="coach-message">
  Transform your life with <span className="highlight">practical</span> and <span className="highlight">sustainable</span> weight loss guided by <span className="highlight">Coach Amyra</span>.
  Lose weight without starvation, extreme diets, or false promises.
</p>

<p className="coach-proof">
  Enjoy your local meals while building discipline, mastering portion control, and creating lasting lifestyle change — backed by real client results and ongoing support.
</p>




 <a href="/programs" className="achievement-btn"> SEE MORE</a>




<div className="achievements-right">
<div className="achievements-image-section">
   <img src="/public/images/coachA.png" alt="With Coach Amyra" />
 {/* <img src="/images/food.png" alt="Healthy local meals" className="food-image" /> */}
</div>

    <div className="achievements-grid">
  <div className="achievement-card">
    <h3>Weight Loss</h3>
    <p>Lose weight safely while building healthy habits.</p>
  </div>

  <div className="achievement-card">
    <h3>Healthy Eating</h3>
    <p>Enjoy food without losing control.</p>
  </div>

  <div className="achievement-card">
    <h3>Confidence</h3>
    <p>Boost mindset, motivation, and self-discipline.</p>
  </div>

  <div className="achievement-card">
    <h3>Long-Term Results</h3>
    <p>Maintain your progress and live healthier for life.</p>
  </div>
</div>

  </div>
  </div>
  </div>
</section>
<section className="why-choose">
  <div className="why-choose-wrapper">

   <div className="why-choose-us-text">
  <h2>What Sets Coach Amyra Apart</h2>
  <p className="why-subtext">
    Our coaching is built on
    <span className="highlight2"> sustainable weight loss</span>,
    <span className="highlight2"> discipline</span>, and
    <span className="highlight2"> real-life results</span>
    without pressure, starvation, or unrealistic expectations.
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
