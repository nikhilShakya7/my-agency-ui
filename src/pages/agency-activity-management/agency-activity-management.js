import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./agency-activity-management.scss";
import {
  FaChartBar,
  FaHammer,
  FaUserFriends,
  FaFileInvoiceDollar,
  FaHome,
} from "react-icons/fa";
import HeaderBar from "../../common/headerBar/headerBar";
import MainCard from "../../common/mainCard/maincard";
import Footer from "../../common/footer/footer";
const cardData = [
  {
    title: "My Income Plan",
    text: "MetLife is a branch of MetLife, Inc. operating in Nepal.",
    icon: <FaFileInvoiceDollar size={28} className="text-primary" />,
  },
  {
    title: "Project 100",
    text: "As the first foreign company to be granted an insurance license.",
    icon: <FaUserFriends size={28} className="text-primary" />,
  },
  {
    title: "Activity Management",
    text: "Our business centres around the heart of local communities.",
    icon: <FaChartBar size={28} className="text-primary" />,
  },
  {
    title: "Contest and Challenges",
    text: "Our business centres around the heart of local communities.",
    icon: <FaHammer size={28} className="text-primary" />,
  },
  {
    title: "Service Policy Benefits",
    text: "Our business centres around the heart of local communities.",
    icon: <FaHome size={28} className="text-primary" />,
  },
];

export default function AgencyActivityManagement() {
  return (
    <>
      <HeaderBar />
      {/* <div className="container overlap-card"> */}
      <MainCard title="Agency Acgtivity Management">
        <div className="container ">
          <div className="row g-4">
            {cardData.map((card, index) => (
              <div className="col-md-4 col-sm-6" key={index}>
                <div className=" shadow-sm border-0 rounded-3 h-100 position-relative">
                  {/* Icon */}
                  <div className="position-absolute top-3 end-0 p-3">
                    {card.icon}
                  </div>

                  {/* Card Body */}
                  <div className="card-body">
                    <h6 className="card-title fw-bold mb-2">{card.title}</h6>
                    <p className="card-text text-muted small mb-3">
                      {card.text}
                    </p>
                    <a
                      href="#"
                      className="card-link text-primary fw-semibold text-decoration-none"
                    >
                      View
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </MainCard>
      <Footer />
      {/* </div> */}
    </>
  );
}
