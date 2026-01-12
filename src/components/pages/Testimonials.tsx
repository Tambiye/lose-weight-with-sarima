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
          Coach Amyra started as a personal weight loss journey and has grown into a trusted weight loss and wellness brand with over 20 dedicated staff members working together to support clients globally.
        </p>
      </div>

      <div className="divider"></div>

      <div className="story-item">
        <h3>Our Mission</h3>
        <p>
          We are an online-based coaching brand committed to helping people lose weight safely while still enjoying their meals. Over the years, we have helped countless individuals achieve visible results through proper guidance, accountability, and mindset transformation.
        </p>
      </div>

      <div className="divider"></div>

      <div className="story-item">
        <h3>Our Values</h3>
        <p>
          Real results, real care, and real transformation. Everything we do is built on honesty, discipline, consistency, and genuine support for every client’s journey.
        </p>
      </div>
    </div>

    <p className="story-conclusion">
      Our success is built on real stories, real results, and genuine care for every client we work with.
    </p>
  </div>
</section>

<section className="testimonials">
  <div className="testimonials-container">
  <h2 className="testimonials-title">Testimonials</h2>

    <ResultsPreview /> </div>  
    
</section>


</>;
}
