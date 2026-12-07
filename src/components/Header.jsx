
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <img
          src="/lets-do-logo.png"
          alt="Let's Do logo"
          className="brand-logo"
        />

        <div>
          <h1>
            Let's <span className="brand-highlight">DO</span>
          </h1>

          <p className="header-tagline">
            Plan it. Track it. Get it done.
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;
