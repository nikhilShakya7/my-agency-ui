import "./footer.scss";

const Footer = (): JSX.Element => (
  <footer className="footer-bar">
    © {new Date().getFullYear()} MetLife, Inc. All Rights Reserved.
  </footer>
);

export default Footer;
