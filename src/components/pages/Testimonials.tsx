import ResultsPreview from "../ResultsPreview";

export default function Testimonials() {
  return <><div className="about-hero-bg">
  <div className="about-hero-overlay">
    <div className="about-hero-grid">

      <div className="about-hero-card">
        <img src="/public/images/lose-weight.png" alt="Lose Weight" />
        <h2>Lose Weight</h2>
      </div>

      <div className="about-hero-card">
        <img src="/public/images/confidence.png" alt="Gain Confidence" />
        <h2>Gain Confidence</h2>
      </div>

      <div className="about-hero-card">
        <img src="/public/images/coachA.png" alt="With Coach Amyra" />
        <h2>With Coach Amyra</h2>
      </div>

    </div>
  </div>
</div>



  
<section className="our-story">
  <div className="our-story-container">
    <h2 className="section-title">Our Story</h2>

    <div className="story-grid">
      
     <div className="story-item">
  <h3>Our Journey</h3>
  <p>
    Coach Amyra began with a personal weight loss journey and grew it into a trusted wellness brand with a dedicated team supporting clients worldwide.
  </p>
  <p className="story-conclusion">
    Our success is built on real stories, real results, and genuine care for every client.
  </p>
</div>

<div className="divider"></div>

<div className="story-item">
  <h3>Our Mission</h3>
  <p>
    We help people lose weight safely while enjoying their meals, providing guidance, accountability, and mindset support to achieve lasting results.
  </p>
  <p className="story-conclusion">
    Every step we take is focused on transforming lives with honesty, consistency, and encouragement.
  </p>
</div>

<div className="divider"></div>

<div className="story-item">
  <h3>Our Values</h3>
  <p>
    Real results, real care, and genuine support define us. We uphold honesty, discipline, consistency, and dedication in everything we do.
  </p>
  <p className="story-conclusion">
    Our values ensure every client experiences transformation and lasting health improvements.
  </p>
</div>

    </div>

    
  </div>
</section>

<section className="testimonials">
  <div className="testimonials-container">
  <h2 className="testimonials-title">Testimonials</h2>

    <ResultsPreview /> </div>  
    
</section>


</>;
}
