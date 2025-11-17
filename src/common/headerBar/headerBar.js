import React from "react";
import "./headerBar.scss";

const HeaderBar = ({
  title,
  linkText = "Dashboard",
  linkHref = "#",
  headerItem = undefined,
}) => {
  return (
    <div className="header-bar">
      <div className="container">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0 bg-transparent">
            <li className="breadcrumb-item">
              <a href={linkHref} className="breadcrumb-link">
                {linkText}
              </a>
            </li>
            <li
              className="breadcrumb-item active text-white"
              aria-current="page"
            >
              {title}
            </li>
          </ol>
          <div className="header-item">{headerItem}</div>
        </nav>
      </div>
    </div>
  );
};

export default HeaderBar;
