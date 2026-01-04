import ResultsPreview from "../ResultsPreview";

export default function Testimonials() {
  return <><div className="about-hero-bg">
  <div className="about-hero-overlay">
    <div className="about-hero-content">
      <h1>Move Better. <br />Feel Stronger.</h1>
      <p>Sustainable fitness built for real life.</p>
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
          Coach Amyra began with a personal weight loss journey that
          transformed her life. What started as self-discipline and
          consistency has grown into a trusted global weight loss and
          wellness brand.
        </p>
      </div>

      <div className="divider"></div>

      
      <div className="story-item">
        <h3>Our Mission</h3>
        <p>
          We help people lose weight safely and sustainably without
          starvation or extreme dieting. Our programs focus on proper
          guidance, accountability, and mindset — while still enjoying
          everyday meals.
        </p>
      </div>

      <div className="divider"></div>

    
      <div className="story-item">
        <h3>Our Values</h3>
        <p>
          Real results, real care, and real transformation. Everything
          we do is built on honesty, discipline, consistency, and
          genuine support for every client’s journey.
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
