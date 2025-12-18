export default function Contact() {
  return <> <section className="contact-us-section">
     
      <div className="contact-info">
        <h2>CONTACT US</h2>
        <p>
          We would love to hear from you. Reach out today and take the first step toward a healthier you.
        </p>

       
        <div className="contact-details">
          <p><strong>Phone / WhatsApp:</strong> +2347036996389</p>
          <p><strong>Email:</strong> <a href="mailto:Samy2envy@gmail.com">Samy2envy@gmail.com</a></p>
          <p><strong>Social Media:</strong></p>
          <ul>
            <li><a href="https://www.facebook.com/share/1Ch5LCX2ZH/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">Facebook 1</a></li>
            <li><a href="https://www.facebook.com/share/14d3KFR2c7/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">Facebook 2</a></li>
            <li><a href="https://t.me/+r24IIss04o4yNzA0" target="_blank" rel="noopener noreferrer">Telegram</a></li>
            <li><a href="https://www.instagram.com/sarahsamirauzochukwu?igsh=MXdsdWhzejAzNjJrdg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
          <p><strong>Location:</strong> Online-based | Serving clients worldwide</p>
        </div>
        </div>
        <div className="contact-form-wrapper">

        {/* Contact Form */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message" rows={5}></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  </>;
}
