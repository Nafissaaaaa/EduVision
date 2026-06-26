export default function JoinUs() {
  return (
    <section id="join-us">
      <div className="content">
        <p className="text-primary">Stay Connected</p>
        <h2>JOIN OUR COMMUNITY</h2>
        <p>
          Have questions or need assistance? Our team is here 24/7 to help you
          get the best learning experience possible. Subscribe and get notified
          about new courses, offers, and free resources.
        </p>
        <form>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email address..."
          />
          <button type="submit">Subscribe</button>
        </form>
        <div className="join-features">
          <span>✓ Free to join</span>
          <span>✓ No spam</span>
          <span>✓ Cancel anytime</span>
        </div>
      </div>
    </section>
  );
}
