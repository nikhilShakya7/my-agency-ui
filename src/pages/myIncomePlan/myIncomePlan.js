import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./myIncomePlan.scss";
import Alert from "../../common/alert/alert";
import MainCard from "../../common/mainCard/maincard";
import HeaderBar from "../../common/headerBar/headerBar";
import Footer from "../../common/footer/footer";

export default function IncomePlanForm() {
  const [formData, setFormData] = useState({
    dream: "",
    targetDate: "",
    dreamGoalAmount: "",
    monthlySaving: "",
    gasWater: "",
    education: "",
    food: "",
    clothes: "",
    medical: "",
    transport: "",
    entertainment: "",
    loanRepayment: "",
    others: "",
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
      <MainCard title="My Income Plan">
        {/* Note Section */}
        <Alert message="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." />
        {/* Dream Section */}
        <div className="mb-4 ">
          <div className="floating-label-group">
            <select
              className="form-control underline-input form-select "
              name="dream"
              value={formData.dream}
              onChange={handleChange}
              onFocus={() => handleFocus("dream")}
              onBlur={() => handleBlur("dream")}
            >
              <option value=""></option>
              <option value="house">Buy a House</option>
              <option value="car">Buy a Car</option>
              <option value="education">Higher Education</option>
              <option value="business">Start a Business</option>
              <option value="retirement">Retirement Planning</option>
            </select>
            <label
              className={`floating-label ${
                focusedFields.dream || formData.dream
                  ? "floating-label--active"
                  : ""
              }`}
            >
              What is your dream?
            </label>
          </div>
        </div>

        {/* Goal Details */}
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <div className="floating-label-group">
              <input
                type="date"
                className="form-control underline-input"
                name="targetDate"
                value={formData.targetDate}
                onChange={handleChange}
                onFocus={() => handleFocus("targetDate")}
                onBlur={() => handleBlur("targetDate")}
              />
              <label
                className={`floating-label ${
                  focusedFields.targetDate || formData.targetDate
                    ? "floating-label--active"
                    : ""
                }`}
              >
                Target date to achieve my dream
              </label>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="floating-label-group">
              <input
                className="form-control underline-input"
                name="dreamGoalAmount"
                value={formData.dreamGoalAmount}
                onChange={handleChange}
                onFocus={() => handleFocus("dreamGoalAmount")}
                onBlur={() => handleBlur("dreamGoalAmount")}
              />
              <label
                className={`floating-label ${
                  focusedFields.dreamGoalAmount || formData.dreamGoalAmount
                    ? "floating-label--active"
                    : ""
                }`}
              >
                Dream goal amount
              </label>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="floating-label-group">
              <input
                className="form-control underline-input"
                name="monthlySaving"
                value={formData.monthlySaving}
                onChange={handleChange}
                onFocus={() => handleFocus("monthlySaving")}
                onBlur={() => handleBlur("monthlySaving")}
              />
              <label
                className={`floating-label ${
                  focusedFields.monthlySaving || formData.monthlySaving
                    ? "floating-label--active"
                    : ""
                }`}
              >
                Monthly saving for future & life cover
              </label>
            </div>
          </div>
        </div>

        {/* Monthly Expenses Section */}
        <h6 className="mb-3">My Monthly Expenses</h6>
        <hr className="section-line-2" />
        <div className="row">
          {[
            ["gasWater", "Gas / Water / Electricity"],
            ["education", "Expenses for Education"],
            ["food", "Food"],
            ["clothes", "Clothes"],
            ["medical", "Medical"],
            ["transport", "Transport / Fuel"],
            ["entertainment", "Entertainment"],
            ["loanRepayment", "Loan Repayment"],
            ["others", "Others"],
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

// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./myIncomePlan.scss";
// import Alert from "../../common/alert/alert";
// import MainCard from "../../common/mainCard/maincard";
// import HeaderBar from "../../common/headerBar/headerBar";
// import Footer from "../../common/footer/footer";
// import Input from "../../common/input/input";
// export default function IncomePlanForm() {
//   const [formData, setFormData] = useState({
//     dream: "",
//     targetDate: "",
//     dreamGoalAmount: "",
//     monthlySaving: "",
//     gasWater: "",
//     education: "",
//     food: "",
//     clothes: "",
//     medical: "",
//     transport: "",
//     entertainment: "",
//     loanRepayment: "",
//     others: "",
//   });

//   // handle change for all fields
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = () => {
//     console.log("Form submitted:", formData);
//     alert("Income Plan submitted successfully!");
//   };

//   return (
//     <div className="bg-light min-vh-100 py-3">
//       {/* Header */}
//       <HeaderBar title="My Income Plan" />

//       <MainCard title="My Income Plan">
//         {/* Note Section */}
//         <Alert message="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." />

//         {/* Dream Section */}
//         <div className="mb-4">
//           <Input
//             name="dream"
//             label="What is your dream?"
//             inputStyle="underlined"
//             type="select"
//             value={formData.dream}
//             onChange={handleChange}
//           >
//             <option value=""></option>
//             <option value="house">Buy a House</option>
//             <option value="car">Buy a Car</option>
//             <option value="education">Higher Education</option>
//             <option value="business">Start a Business</option>
//             <option value="retirement">Retirement Planning</option>
//           </Input>
//         </div>

//         {/* Goal Details */}
//         <div className="row mb-4">
//           <div className="col-md-4 mb-3">
//             <Input
//               name="targetDate"
//               label="Target date to achieve my dream"
//               type="date"
//               inputStyle="underlined"
//               value={formData.targetDate}
//               onChange={handleChange}
//             />
//           </div>
//           <div className="col-md-4 mb-3">
//             <Input
//               name="dreamGoalAmount"
//               label="Dream goal amount"
//               inputStyle="underlined"
//               value={formData.dreamGoalAmount}
//               onChange={handleChange}
//             />
//           </div>
//           <div className="col-md-4 mb-3">
//             <Input
//               name="monthlySaving"
//               label="Monthly saving for future & life cover"
//               inputStyle="underlined"
//               value={formData.monthlySaving}
//               onChange={handleChange}
//             />
//           </div>
//         </div>

//         {/* Monthly Expenses Section */}
//         <h6 className="mb-3">My Monthly Expenses</h6>
//         <hr className="section-line-2" />
//         <div className="row">
//           {[
//             ["gasWater", "Gas / Water / Electricity"],
//             ["education", "Expenses for Education"],
//             ["food", "Food"],
//             ["clothes", "Clothes"],
//             ["medical", "Medical"],
//             ["transport", "Transport / Fuel"],
//             ["entertainment", "Entertainment"],
//             ["loanRepayment", "Loan Repayment"],
//             ["others", "Others"],
//           ].map(([name, label], i) => (
//             <div className="col-md-4 mb-3" key={i}>
//               <Input
//                 name={name}
//                 label={label}
//                 inputStyle="underlined"
//                 value={formData[name]}
//                 onChange={handleChange}
//               />
//             </div>
//           ))}
//         </div>

//         {/* Submit Button */}
//         <div className="mt-4">
//           <button
//             type="button"
//             className="btn btn-primary px-4"
//             onClick={handleSubmit}
//           >
//             Submit
//           </button>
//         </div>
//       </MainCard>

//       <Footer />
//     </div>
//   );
// }
