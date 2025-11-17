import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import "./header-bar.scss";

export type HeaderBarProps = {
  title: string;
  linkText?: string;
  linkHref?: string;
  headerItem?: ReactNode;
};

const HeaderBar = ({
  title,
  linkText = "Dashboard",
  linkHref = "/",
  headerItem,
}: HeaderBarProps): JSX.Element => (
  <header className="header-bar">
    <div className="container">
      <nav aria-label="breadcrumb" className="header-bar__nav">
        <ol className="breadcrumb mb-0 bg-transparent">
          <li className="breadcrumb-item">
            <Link to={linkHref} className="breadcrumb-link">
              {linkText}
            </Link>
          </li>
          <li className="breadcrumb-item active text-white" aria-current="page">
            {title}
          </li>
        </ol>
        {headerItem && <div className="header-item">{headerItem}</div>}
      </nav>
    </div>
  </header>
);

export default HeaderBar;
