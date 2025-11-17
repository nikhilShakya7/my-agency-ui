import { useState, type ChangeEvent } from "react";

import Alert from "@/components/common/alert/alert";
import Footer from "@/components/common/footer/footer";
import HeaderBar from "@/components/common/header-bar/header-bar";
import MainCard from "@/components/common/main-card/main-card";

import "./project-100.scss";

type ProjectField =
  | "date"
  | "name"
  | "phone"
  | "address"
  | "age"
  | "martialStatus"
  | "children"
  | "childrenAge"
  | "occupation"
  | "annualIncome"
  | "remarks";

type FormState = Record<ProjectField, string>;

const initialForm: FormState = {
  date: "",
  name: "",
  phone: "",
  address: "",
  age: "",
  martialStatus: "",
  children: "",
  childrenAge: "",
  occupation: "",
  annualIncome: "",
  remarks: "",
};

const fields: Array<[ProjectField, string]> = [
  ["date", "Date"],
  ["name", "Name"],
  ["phone", "Phone No."],
  ["address", "Address"],
  ["age", "Age"],
  ["martialStatus", "Marital Status"],
  ["children", "Children"],
  ["childrenAge", "Age of children"],
  ["occupation", "Occupation"],
  ["annualIncome", "Annual Income"],
];

const Project100 = (): JSX.Element => {
  const [formData, setFormData] = useState<FormState>(initialForm);
  const [focusedFields, setFocusedFields] = useState<Partial<Record<ProjectField, boolean>>>({});

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = event.target as {
      name: ProjectField;
      value: string;
    };
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFocus = (fieldName: ProjectField): void => {
    setFocusedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  const handleBlur = (fieldName: ProjectField): void => {
    if (!formData[fieldName]) {
      setFocusedFields((prev) => ({ ...prev, [fieldName]: false }));
    }
  };

  const handleSubmit = (): void => {
    // eslint-disable-next-line no-alert
    alert("Project 100 submitted successfully!");
  };

  return (
    <div className="project-100 bg-light min-vh-100 py-3">
      <HeaderBar title="Project 100" />
      <MainCard title="Project-100">
        <Alert message="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book." />

        <div className="row">
          {fields.map(([field, label]) => (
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

        <div className="floating-label-group">
          <textarea
            className="form-control underline-input"
            placeholder="Remark"
            name="remarks"
            rows={3}
            onChange={handleChange}
            onFocus={() => handleFocus("remarks")}
            onBlur={() => handleBlur("remarks")}
            value={formData.remarks}
          />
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

export default Project100;
