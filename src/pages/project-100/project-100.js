import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Alert from "../../common/alert/alert";
import MainCard from "../../common/mainCard/maincard";
import HeaderBar from "../../common/headerBar/headerBar";
import "./project-100.scss";
import Footer from "../../common/footer/footer";
export default function Project100Form() {
  const [formData, setFormData] = useState({
    date: "",
    name: "",
    phone: "",
    address: "",
    martialStatus: "",
    children: "",
    food: "",
    childrenAge: "",
    medical: "",
    occupation: "",
    annualIncome: "",
  });

  const [focusedFields, setFocusedFields] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFocus = (fieldName) => {
    setFocusedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  const handleBlur = (fieldName) => {
    if (!formData[fieldName]) {
      setFocusedFields((prev) => ({ ...prev, [fieldName]: false }));
    }
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    alert("Income Plan submitted successfully!");
  };

  return (
    <div className="bg-light min-vh-100 py-3">
      {/* Header */}
      <HeaderBar title="My Income Plan" />

      {/* Main Card */}
      {/* <div className="container overlap-card"> */}
      <MainCard title="Project-100">
        {/* Note Section */}
        <Alert message="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." />

        {/* Monthly Expenses Section */}
        <div className="row">
          {[
            ["date", "Date"],
            ["name", "Name"],
            ["phone", "Phone No."],
            ["address", "Address"],
            ["age", "Age"],
            ["martialStatus", "Martial Status"],
            ["children", "Children"],
            ["childrenAge", "Age of children"],
            ["occupation", "Occupation"],
            ["annualIncome", "Anual Income"],
          ].map(([name, label], i) => (
            <div className="col-md-4 mb-3" key={i}>
              <div className="floating-label-group">
                <input
                  className="form-control underline-input"
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  onFocus={() => handleFocus(name)}
                  onBlur={() => handleBlur(name)}
                />
                <label
                  className={`floating-label ${
                    focusedFields[name] || formData[name]
                      ? "floating-label--active"
                      : ""
                  }`}
                >
                  {label}
                </label>
              </div>
            </div>
          ))}
        </div>
        <textarea
          class="form-control"
          placeholder="Remark"
          id="floatingTextarea2"
          rows="3"
        ></textarea>

        {/* Submit Button */}
        <div className="mt-4">
          <button
            type="button"
            className="btn btn-primary px-4"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </MainCard>
      <Footer />
    </div>
    // </div>
  );
}
