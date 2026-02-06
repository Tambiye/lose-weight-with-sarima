
import { Link } from 'react-router-dom';

const programData = [
  // {
  //   id: 1,
  //   title: "21 Days Full Body Class",
  //   price: "₦5,000",
  //   desc: "Kickstart weight loss and improve overall fitness.",
  //   vip: false,
  // },
    {
    id: 8,
    title: "3 Months Private VIP",
    price: "₦85,000",
    desc: "Premium coaching for deep transformation.",
    vip: true,
  },
    {
    id: 6,
    title: "4 Weeks Boss VIP Coaching",
    price: "₦30,000 ",
    desc: "One-on-one personalized coaching and accountability.",
    vip: true,
  },
   {
    id: 7,
    title: "3 Months Group Program",
    price: "₦20,000",
    desc: "Long-term group program for lasting results.",
    vip: false,
  },
  {
    id: 5,
    title: "4 Weeks Men’s Class",
    price: "₦10,000",
    desc: "Strength-focused training tailored for men.",
    vip: false,
  },


  {
    id: 3,
    title: "4 Weeks Tummy Blast Class",
    price: "₦7,000",
    desc: "Focused core workouts for tummy fat reduction.",
    vip: false,
  },
  {
    id: 4,
    title: "4 Weeks Breastfeeding Moms",
    price: "₦7,000",
    desc: "Safe workouts for moms (3 months postpartum & above).",
    vip: false,
  },
 
{
  id: 2,
  title: "4 Weeks Meal Plan (DIY)",
  price: "₦5,000",
desc: "Self-guided meal plan for healthy weight loss.",
  vip: false,
},

];

const Programs = () => {
  return (
    <section className="programs-section">
      <div className="programs-container">
        <header className="programs-header">
          <h2 className="section-title">Our Programs & Pricing</h2>
          <p className="section-intro">
            Structured online fitness and weight-loss programs designed for
            your goals, lifestyle, and budget.
          </p>
        </header>

        <div className="programs-grid">
          {programData.map((item) => (
            <div
              key={item.id}
              className={`program-card ${item.vip ? "vip-highlight" : ""}`}
            >
              {item.vip }
              <h4>{item.title}</h4>
              <p className="price">{item.price}</p>
              <p className="description">{item.desc}</p>

              {/* Added the features list here */}
              <div className="program-card-body">
          <ul>
   {item.id === 2 ? (
    <>
      <li>4-week structured meal guide</li>
      <li>Affordable, easy-to-find food options</li>
      <li>Portion control tips for sustainable results</li>
    </>
  ) : (
    <>
      {/* <li>Live workout sessions</li> */}
      <li>Fat-burning training</li>
      <li>Nutrition guidance</li>
      <li>Progress tracking</li>
    </>
  )}

  {/* Extra for medium & long programs */}
  {( item.id === 3 || item.id === 4 || item.id === 5 || item.id === 7) && (
    <li> Goal-focused results</li>
  )}

  {/* Extra for 3-month group */}
  {item.id === 7 && <li>Long-term transformation</li>}

  {/* VIP Plans */}
  {item.vip && (
    <>
      <li>1-on-1 coaching</li>
      <li>Custom workout & meals</li>
      <li> Priority support</li>
    </>
  )}
</ul>

              </div>
<Link
  to="/booking"  // <-- updated route
  className="join-btn"
  aria-label={`Join ${item.title}`}
>
  {item.vip ? "Apply for VIP" : "Get Started"}
</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;