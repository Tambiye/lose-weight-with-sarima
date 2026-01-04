// Home.tsx
import React from "react";
import AnimatedReviews from "../AnimatedReviews";
import {
  Salad,
  Brain,
  TrendingDown,
  HeartHandshake,
  Wallet,
  Utensils
} from "lucide-react";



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
      extreme dieting, or unrealistic promises.
    </p>

    <a href="/programs" className="hero-btn">
  JOIN THE PROGRAM
</a>
  <img
    src="/images/sportwoman.jpg"
    loading="lazy"
    alt="Woman exercising"
    className="hero-bg"
  />

    <div className="rating">
     
      
     <AnimatedReviews />


    </div>
  </div>

  <div className="hero-images">
    
  </div>
</section>
<section className="achievements-section">
  <div className="achievements-container">
 <div className="achievements-text">
  <h2>Your Achievements with Coach Amyra</h2>
<p className="coach-message">
  Transform your life with <span className="highlight">practical</span>, <span className="highlight">sustainable</span> weight loss strategies guided by <span className="highlight">Coach Amyra</span>.
  Coach Amyra helps busy men and women lose weight without starvation, extreme diets, or false promises.
</p>

<p className="coach-proof">
  Enjoy your regular local meals while building discipline, mastering portion control, and making long-term lifestyle changes, with proven results, real client testimonials, and continuous support every step of the way.
</p>




 <a href="/programs" className="achievement-btn"> SEE MORE</a>




<div className="achievements-right">
<div className="achievements-image-section">
 <img src="/images/food.jpg" alt="Healthy local meals" className="food-image" /></div>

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

<section className="who-we-are">
  <div className="who-we-are-wrapper">

    <div className="who-we-are-quote">
    
   <p className="quote-text">
  With Coach Amyra, coaching is centered on healthy habits, mindset, and routines you can sustain long-term.
  <span className="highlight"><br />You’re supported with care and consistency throughout your journey.</span>
</p>
<a href="/programs" className="program-cta">
  start now
</a>

      </div>

    <div className="who-we-are-content">
     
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

  </div>
  <div className="image-grid">
  <img src="/images/IMG-20251216-WA0072.jpg" alt="Image 2" />
  <img src="/images/IMG-20251216-WA0050.jpg" alt="Image 3" />
  <img src="/images/IMG-20251216-WA0059.jpg" alt="Image 4" />
</div>

</section>


<section className="what-we-do">
  <div className="what-we-do-wrapper">

  
  <div className="what-we-do-text">
    <div>
 <h2>The Amyra Approach to Sustainable Weight Loss</h2>

</div>
<div>
  <p className="intro">
    We offer <span className="highlight">guided online weight loss coaching</span> built to support your
    <span className="highlight"> real lifestyle</span> with no starvation, no pressure, and no extreme rules.
  </p>

  <p className="closing">
    Our programs focus on <span className="highlight">sustainable fat loss</span> and
    <span className="highlight"> long-term habit building</span>, helping you achieve results you can
    maintain for life.
  </p>

  <a href="/programs" className="primary-btn">View Our Programs</a>
</div>
</div>

  </div>
 <div className="what-we-do-images">

  {/* meals 1 → had 1, now completed */}
  <div className="meals">
    <div className="meal-item">
      <img
        src="/images/different-types-porridge-with-vegetables-plate-with-rice-bowls-table.jpg"
        alt="Different types of porridge with vegetables and rice bowls on a table"
        loading="eager"
      />
      <h3>Real Food Variety</h3>
    </div>

    <div className="meal-item">
      <img
        src="/images/man-eating-big-hamburger.jpg"
        alt="Man eating a big hamburger"
        loading="eager"
      />
      <h3>Flexible Eating</h3>
    </div>
  </div>

  {/* meals 2 → already correct */}
  <div className="meals">
    <div className="meal-item">
      <img
        src="/images/meal-planning-clipboard-food-arrangement.jpg"
        alt="Meal planning with healthy food arrangement"
        loading="eager"
      />
      <h3>Personalized Meal Planning</h3>
    </div>

    <div className="meal-item">
      <img
        src="/images/healthy-meal-food-arrangement.jpg"
        alt="Healthy meal food arrangement"
        loading="eager"
      />
      <h3>Balanced & Nutritious Meals</h3>
    </div>
  </div>

  {/* meals 3 → kept 2, removed extras */}
  <div className="meals">
    <div className="meal-item">
      <img
        src="/images/side-view-woman-doing-sport-with-stats.jpg"
        alt="Side view of woman exercising with fitness stats"
        loading="eager"
      />
      <h3>Progress Tracking</h3>
    </div>

    <div className="meal-item">
      <img
        src="/images/couple-home-spending-time-together.jpg"
        alt="Couple spending time together at home"
        loading="eager"
      />
      <h3>Lifestyle Support</h3>
    </div>
  </div>

  {/* meals 4 → had 1, now completed */}
  <div className="meals">
    <div className="meal-item">
      <img
        src="/images/young-adult-enjoying-yoga-nature.jpg"
        alt="Young adult enjoying yoga in nature"
        loading="eager"
      />
      <h3>Mind–Body Wellness</h3>
    </div>

    <div className="meal-item">
      <img
        src="/images/medium-shot-black-woman-relaxing-home (2).jpg"
        alt="Black woman relaxing at home"
        loading="eager"
      />
      <h3>Accountability</h3>
    </div>
  </div>

</div>



    
</section>






    </>
  );
};

export default Home;
