import { createElement, type ComponentType } from "react";
import { FaChartBar, FaHammer, FaUserFriends, FaFileInvoiceDollar, FaHome } from "react-icons/fa";

import Footer from "@/components/common/footer/footer";
import HeaderBar from "@/components/common/header-bar/header-bar";
import MainCard from "@/components/common/main-card/main-card";

import "./agency-activity-management.scss";
const iconFactory = (IconComponent: ComponentType<any>) => () =>
  createElement(IconComponent, { size: 28, className: "text-primary" });

type Card = {
  title: string;
  text: string;
  icon: () => JSX.Element;
};

const cardData: Card[] = [
  {
    title: "My Income Plan",
    text: "MetLife is a branch of MetLife, Inc. operating in Nepal.",
    // @ts-ignore Temporary until react-icons ships React 19 typings
    icon: iconFactory(FaFileInvoiceDollar),
  },
  {
    title: "Project 100",
    text: "As the first foreign company to be granted an insurance license.",
    // @ts-ignore Temporary until react-icons ships React 19 typings
    icon: iconFactory(FaUserFriends),
  },
  {
    title: "Activity Management",
    text: "Our business centres around the heart of local communities.",
    // @ts-ignore Temporary until react-icons ships React 19 typings
    icon: iconFactory(FaChartBar),
  },
  {
    title: "Contest and Challenges",
    text: "Our business centres around the heart of local communities.",
    // @ts-ignore Temporary until react-icons ships React 19 typings
    icon: iconFactory(FaHammer),
  },
  {
    title: "Service Policy Benefits",
    text: "Our business centres around the heart of local communities.",
    // @ts-ignore Temporary until react-icons ships React 19 typings
    icon: iconFactory(FaHome),
  },
];

const AgencyActivityManagement = (): JSX.Element => (
  <>
    <HeaderBar title="Agency Activity Management" />
    <MainCard title="Agency Activity Management">
      <div className="container">
        <div className="row g-4">
          {cardData.map((card) => {
            const Icon = card.icon;
            return (
              <div className="col-md-4 col-sm-6" key={card.title}>
                <div className="activity-card shadow-sm border-0 rounded-3 h-100 position-relative">
                  <div className="position-absolute top-0 end-0 p-3">
                    <Icon />
                  </div>
                  <div className="card-body">
                    <h6 className="card-title fw-bold mb-2">{card.title}</h6>
                    <p className="card-text text-muted small mb-3">{card.text}</p>
                    <button
                      type="button"
                      className="card-link text-primary fw-semibold text-decoration-none btn btn-link p-0"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MainCard>
    <Footer />
  </>
);

export default AgencyActivityManagement;
