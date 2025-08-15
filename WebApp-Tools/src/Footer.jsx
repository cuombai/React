
const Footer = () => {
  const year = new Date().getFullYear();

 return (
    <footer className="footer">
      <div className="footer-bottom">
        <p>&copy; {year} Curtis. All rights reserved.</p>
      </div>
      <div>
       <select className="language-select">
          <option value="en">English</option>
          <option value="sw">Swahili</option>
        </select>
      </div>
    </footer>
  );
};

export default Footer;
