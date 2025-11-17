import type { ReactNode } from "react";
import clsx from "classnames";
import "./main-card.scss";

type MainCardProps = {
  title?: string;
  children: ReactNode;
  className?: string;
};

const MainCard = ({ title, children, className }: MainCardProps): JSX.Element => (
  <section className="container overlap-card">
    <div className={clsx("custom-card", className)}>
      <div className="custom-card-body">
        {title && (
          <div className="custom-card-title">
            <h4>{title}</h4>
          </div>
        )}
        <hr className="section-line" />
        {children}
      </div>
    </div>
  </section>
);

export default MainCard;
