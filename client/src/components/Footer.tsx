import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <span className="footer__mark">The Higher Keys</span>
        <span className="footer__meta">
          &copy; {year} The Higher Keys &middot; Brown University
        </span>
        <a href="#top" className="footer__back">
          Back to top &uarr;
        </a>
      </div>
    </footer>
  );
}
