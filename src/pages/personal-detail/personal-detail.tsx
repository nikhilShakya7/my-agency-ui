import Footer from "@/components/common/footer/footer";
import HeaderBar from "@/components/common/header-bar/header-bar";
import MainCard from "@/components/common/main-card/main-card";

import "./personal-detail.scss";

type Person = {
  name: string;
  referralName: string;
  phone: string;
  age: number;
  maritalStatus: string;
  children: number;
  childrenAges: string;
  occupation: string;
  income: string;
  date: string;
  status: "Prospects" | "Calls" | "Appointment" | "Closing" | string;
  referral: string;
  remarks: string;
};

const personalDetail: Person = {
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

const PersonalDetails = (): JSX.Element => {
  const getStatusBadge = (status: Person["status"]): JSX.Element => {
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
        <div className="personal-detail row">
          {/* Left Column */}
          <div className="col-md-6 mb-3">
            <div className="mb-3">
              <small className="text-muted d-block">Name</small>
              <strong>
                {personalDetail.name}{" "}
                <span className="badge bg-secondary ms-1">{personalDetail.referral}</span>
              </strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Phone Number</small>
              <strong>{personalDetail.phone}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Marital Status</small>
              <strong>{personalDetail.maritalStatus}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Occupation</small>
              <strong>{personalDetail.occupation}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Annual Income</small>
              <strong>{personalDetail.income}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Date</small>
              <strong>{personalDetail.date}</strong>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-md-6 mb-3">
            <div className="mb-3">
              <small className="text-muted d-block">Referral’s Name</small>
              <strong>{personalDetail.referralName}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Age</small>
              <strong>{personalDetail.age}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Children</small>
              <strong>{personalDetail.children}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Children’s Age</small>
              <strong>{personalDetail.childrenAges}</strong>
            </div>

            <div className="mb-3">
              <small className="text-muted d-block">Status</small>
              {getStatusBadge(personalDetail.status)}
            </div>
          </div>
        </div>

        {/* Remarks */}
        <div className="mt-4">
          <small className="text-muted d-block mb-1">Remarks</small>
          <p className="mb-4">{personalDetail.remarks}</p>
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
};

export default PersonalDetails;
