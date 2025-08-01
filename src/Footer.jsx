import './Footer.css';

function Footer({logo, placeholder}) {
  return (
    <footer className="footer">
       <div className="logo-footer">
        <img src={logo} alt="logo" />
      </div>
      <div className="email-input">
        <input type="email" placeholder={placeholder} />
        <button>Submit</button>
      </div>
    </footer>
  );
}

export default Footer;