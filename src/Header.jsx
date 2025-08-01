import './Header.css';

function Header({ link1, link2, link3, link4, href1, href2, href3, href4 }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src="https://cdn.cookielaw.org/logos/c046eb22-33d5-43cd-9e7b-28a54872fef2/0195b3a0-3207-70a4-9e99-3bb602ff4819/b8c365f2-5db9-433a-a52d-bff3c3508449/LogoRM.png"
          alt="Logo"
        />
      </div>

      <div className="inputs">
        <a href={href1} target='blank'>{link1}</a>
        <a href={href2} target='blank'>{link2}</a>
        <a href={href3} target='blank'>{link3}</a>
        <a href={href4} target='blank'>{link4}</a>
      </div>
    </nav>
  );
}

export default Header;