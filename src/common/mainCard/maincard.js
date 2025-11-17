import React from "react";
import "./mainCard.scss";

const Card = ({ title, children, className = "" }) => {
  return (
    <div className="container overlap-card">
      <div className={`custom-card ${className}`}>
        <div className="custom-card-body">
          <div className="header">
            {title && (
              <div className="custom-card-title">
                <h4>{title}</h4>
              </div>
            )}
          </div>
          <hr className="section-line" />

          {children}
        </div>
      </div>
    </div>
  );
};

export default Card;
