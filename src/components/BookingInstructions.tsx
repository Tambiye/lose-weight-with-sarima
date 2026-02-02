import { Target, CreditCard, Smartphone, Rocket } from "lucide-react";


const BookingInstructions = () => {
  const steps = [
  {
    id: "01",
    title: "Select Your Program",
    desc: "Choose the weight loss or fitness program that best fits your goals from our curated list above.",
    icon: Target,
  },
  {
    id: "02",
    title: "Secure Payment",
   desc: "Transfer the program fee to our official Selar account using a secure and trusted payment process.",

    isPayment: true,
    icon: CreditCard,
  },
  {
    id: "03",
    title: "Send Proof",
    desc: "Take a screenshot of your successful transaction and send it to our team on WhatsApp.",
    hasAction: true,
    icon: Smartphone,
  },
  {
    id: "04",
    title: "Get Started",
    desc: "Our team will verify your payment and send you the onboarding kit to start your transformation.",
    icon: Rocket,
  },
];

  return (
    <section className="booking-section">
      <div className="booking-container">
        <header className="booking-header">
          <h2 className="booking-title">How to Book Your Program</h2>
          <p className="booking-subtitle">
            Follow these four simple steps to secure your spot and start your journey today.
          </p>
        </header>

        <div className="booking-steps-grid">
          {steps.map((step) => (
            <div key={step.id} className="step-card">
              <div className="step-number">{step.id}</div>
             <div className="step-icon">
  <step.icon size={64} strokeWidth={1.8} />
</div>

              <h3>{step.title}</h3>
              <p>{step.desc}</p>

              {step.isPayment && (
                
                <a href="https://selar.com/standardprogram" className="whatsapp-booking-btn">
  <strong>Pay Here </strong>
</a>

          
              )}

              {step.hasAction && (
                
               
                  <a href="https://wa.me/2347036996389" className="whatsapp-booking-btn">
               Send Proof
          </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookingInstructions;