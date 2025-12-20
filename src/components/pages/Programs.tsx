

const programData = [
  {
    id: 1,
    title: "21 Days Full Body Class",
    price: "₦5,000",
    desc: "Kickstart weight loss and improve overall fitness.",
    vip: false,
  },
  {
    id: 2,
    title: "4 Weeks Full Body Class",
    price: "₦7,000",
    desc: "Build strength, burn fat, and improve endurance.",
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
    id: 5,
    title: "4 Weeks Men’s Class",
    price: "₦10,000",
    desc: "Strength-focused training tailored for men.",
    vip: false,
  },
   {
    id: 7,
    title: "3 Months Group Program",
    price: "₦20,000",
    desc: "Long-term group program for lasting results.",
    vip: false,
  },
  {
    id: 6,
    title: "4 Weeks Boss VIP Coaching",
    price: "₦30,000 / $25",
    desc: "One-on-one personalized coaching and accountability.",
    vip: true,
  },
 
  {
    id: 8,
    title: "3 Months Private VIP",
    price: "₦85,000",
    desc: "Premium one-on-one coaching for deep transformation.",
    vip: true,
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
              className={`program-card ${
                item.vip ? "vip-highlight" : ""
              }`}
            >
              {item.vip && <span className="premium-tag"></span>}
              <h4>{item.title}</h4>
              <p className="price">{item.price}</p>
              <p className="description">{item.desc}</p>
              {/* <button
                className="join-btn"
                aria-label={`Join ${item.title}`}
              >
                {item.vip ? "Apply for VIP" : "Get Started"}
              </button> */}
            </div>
            
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
