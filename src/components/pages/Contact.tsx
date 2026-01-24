export default function Contact() {
  return <> <section className="contact-us-section">
     
      <div className="contact-info">
        <h2>CONTACT US</h2>
        <p>
          We would love to hear from you. Reach out today and take the  first  <span className="highlight3">step toward a healthier you.</span>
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
       <form className="contact-form">
  <div className="form-grid">
    <div className="form-group">
      <label>Full Name</label>
      <input type="text" placeholder="John Doe" />
    </div>

    <div className="form-group">
      <label>Email Address</label>
      <input type="email" placeholder="example@email.com" />
    </div>

    <div className="form-group">
      <label>Subject</label>
      <select aria-label="Subject">
  <option>Select subject</option>
  <option>Coaching Inquiry</option>
  <option>Partnership</option>
  <option>General Question</option>
</select>

    </div>

    <div className="form-group">
      <label>Custom Subject</label>
      <input type="text" placeholder="Optional" />
    </div>
  </div>

  <div className="form-group full-width">
    <label>How can we help you?</label>
    <textarea rows={5} placeholder="Write your message here..."></textarea>
  </div>

  <p className="form-note">
    By submitting this form you agree to our <span>Privacy Policy</span>
  </p>

  <button type="submit">Send message</button>
</form>

      </div>
    </section>
  </>;
}
