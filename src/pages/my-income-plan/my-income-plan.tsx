import { useState, type ChangeEvent } from "react";

import Alert from "@/components/common/alert/alert";
import Footer from "@/components/common/footer/footer";
import HeaderBar from "@/components/common/header-bar/header-bar";
import MainCard from "@/components/common/main-card/main-card";

import "./my-income-plan.scss";

type IncomePlanField =
  | "dream"
  | "targetDate"
  | "dreamGoalAmount"
  | "monthlySaving"
  | "gasWater"
  | "education"
  | "food"
  | "clothes"
  | "medical"
  | "transport"
  | "entertainment"
  | "loanRepayment"
  | "others";

type FormState = Record<IncomePlanField, string>;

const initialFormState: FormState = {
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
};

const IncomePlanForm = (): JSX.Element => {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [focusedFields, setFocusedFields] = useState<Partial<Record<IncomePlanField, boolean>>>({});

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = event.target as {
      name: IncomePlanField;
      value: string;
    };

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFocus = (fieldName: IncomePlanField): void => {
    setFocusedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  const handleBlur = (fieldName: IncomePlanField): void => {
    if (!formData[fieldName]) {
      setFocusedFields((prev) => ({ ...prev, [fieldName]: false }));
    }
  };

  const handleSubmit = (): void => {
    // eslint-disable-next-line no-alert
    alert("Income Plan submitted successfully!");
  };

  const monthlyFields: Array<[IncomePlanField, string]> = [
    ["gasWater", "Gas / Water / Electricity"],
    ["education", "Expenses for Education"],
    ["food", "Food"],
    ["clothes", "Clothes"],
    ["medical", "Medical"],
    ["transport", "Transport / Fuel"],
    ["entertainment", "Entertainment"],
    ["loanRepayment", "Loan Repayment"],
    ["others", "Others"],
  ];

  return (
    <div className="income-plan bg-light min-vh-100 py-3">
      <HeaderBar title="My Income Plan" />

      <MainCard title="My Income Plan">
        <Alert message="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." />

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
                focusedFields.dream || formData.dream ? "floating-label--active" : ""
              }`}
            >
              What is your dream?
            </label>
          </div>
        </div>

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
                  focusedFields.targetDate || formData.targetDate ? "floating-label--active" : ""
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

        <h6 className="mb-3">My Monthly Expenses</h6>
        <hr className="section-line-2" />
        <div className="row">
          {monthlyFields.map(([field, label]) => (
            <div className="col-md-4 mb-3" key={field}>
              <div className="floating-label-group">
                <input
                  className="form-control underline-input"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  onFocus={() => handleFocus(field)}
                  onBlur={() => handleBlur(field)}
                />
                <label
                  className={`floating-label ${
                    focusedFields[field] || formData[field] ? "floating-label--active" : ""
                  }`}
                >
                  {label}
                </label>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <button type="button" className="btn btn-primary px-4" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </MainCard>
      <Footer />
    </div>
  );
};

export default IncomePlanForm;
