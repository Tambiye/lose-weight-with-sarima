import React from 'react';
import { Link } from 'react-router-dom';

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
              className={`program-card ${item.vip ? "vip-highlight" : ""}`}
            >
              {item.vip && <span className="premium-tag">VIP</span>}
              <h4>{item.title}</h4>
              <p className="price">{item.price}</p>
              <p className="description">{item.desc}</p>

              {/* Added the features list here */}
              <div className="program-card-body">
                <ul>
                  {/* Base for ALL plans */}
                  <li>✔ Live guided workout sessions</li>
                  <li>✔ Structured fat-burning workouts</li>
                  <li>✔ Nutrition & healthy eating guidance</li>
                  <li>✔ Habit & mindset coaching</li>
                  <li>✔ Weekly progress tracking</li>
                  <li>✔ Support group & accountability</li>

                  {/* Extra for medium & long programs */}
                  {(item.id === 2 || item.id === 3 || item.id === 4 || item.id === 5 || item.id === 7) && (
                    <>
                      <li>✔ Goal-based training plan</li>
                      <li>✔ Body-toning & shaping focus</li>
                      <li>✔ Weekly coaching check-ins</li>
                    </>
                  )}

                  {/* Extra for 3-month group */}
                  {item.id === 7 && (
                    <>
                      <li>✔ Long-term transformation plan</li>
                      <li>✔ Monthly progress reviews</li>
                      <li>✔ Fat-loss & maintenance guidance</li>
                    </>
                  )}

                  {/* VIP Plans */}
                  {item.vip && (
                    <>
                      <li>✔ 1-on-1 private coaching</li>
                      <li>✔ Personalised workout plan</li>
                      <li>✔ Custom fat-loss & meal strategy</li>
                      <li>✔ Weekly body & progress reviews</li>
                      <li>✔ Daily accountability & follow-ups</li>
                      <li>✔ Priority WhatsApp support</li>
                      <li>✔ Faster, guided transformation</li>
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