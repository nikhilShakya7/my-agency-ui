import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./personalDetail.scss";
import MainCard from "../../common/mainCard/maincard";
import HeaderBar from "../../common/headerBar/headerBar";
import Footer from "../../common/footer/footer";
import Table from "../../common/table/table";
import ProjectStatusTable from "../status/status";
export default function PersonalDetails() {
  const person = {
    name: "Albert Flores",
    referralName: "Brooklyn Simmons",
    phone: "9840158663",
    age: 36,
    maritalStatus: "Married",
    children: 2,
    childrenAges: "2,8",
    occupation: "Acupuncturist",
    income: "32,200,000",
    date: "--",
    status: "Closing",
    referral: "Referral",
    remarks:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Prospects":
        return <span className="badge bg-success">Prospects</span>;
      case "Calls":
        return <span className="badge bg-warning text-dark">Calls</span>;
      case "Appointment":
        return <span className="badge bg-warning text-dark">Appointment</span>;
      case "Closing":
        return <span className="badge bg-danger">Closing</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  return (
    <>
      <HeaderBar title="Personal Details" />

      <MainCard title="Personal Details">
        <div className="row">
          {/* Left Column */}
          <div className="col-md-6 mb-3">
            <div className="mb-3">
              <small className="text-muted d-block">Name</small>
              <strong>
                {person.name}{" "}
                <span className="badge bg-secondary ms-1">
                  {person.referral}
                </span>
              </strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Phone Number</small>
              <strong>{person.phone}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Marital Status</small>
              <strong>{person.maritalStatus}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Occupation</small>
              <strong>{person.occupation}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Annual Income</small>
              <strong>{person.income}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Date</small>
              <strong>{person.date}</strong>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-md-6 mb-3">
            <div className="mb-3">
              <small className="text-muted d-block">Referral’s Name</small>
              <strong>{person.referralName}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Age</small>
              <strong>{person.age}</strong>
            </div>                      

            <div className="mb-3">
              <small className="text-muted d-block">Children</small>
              <strong>{person.children}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Children’s Age</small>
              <strong>{person.childrenAges}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Status</small>
              {getStatusBadge(person.status)}
            </div>
          </div>
        </div>

        {/* Remarks */}
        <div className="mt-4">
          <small className="text-muted d-block mb-1">Remarks</small>
          <p className="mb-4">{person.remarks}</p>
        </div>

        {/* Action Buttons */}
        <div className="d-flex gap-3">
          <button className="btn btn-primary">Edit Personal Details</button>
          <button className="btn btn-outline-primary">Update Status</button>
          <button className="btn btn-outline-secondary">Cancel</button>
        </div>
      </MainCard>
      <Footer />
    </>
  );
}
