import Footer from "@/components/common/footer/footer";
import HeaderBar from "@/components/common/header-bar/header-bar";
import MainCard from "@/components/common/main-card/main-card";

import "./status.scss";

type Prospect = {
  sn: string;
  name: string;
  phone: string;
  age: number;
  status: string;
  response: string;
  note: string;
};

const data: Prospect[] = [
  {
    sn: "01",
    name: "Robert Fox",
    phone: "9840258776",
    age: 45,
    status: "Prospects",
    response: "--",
    note: "",
  },
  {
    sn: "02",
    name: "Courtney Henry",
    phone: "9842158669",
    age: 56,
    status: "Calls",
    response: "Not Interested",
    note: "",
  },
  {
    sn: "03",
    name: "Jerome Bell",
    phone: "9814566872",
    age: 35,
    status: "Appointment",
    response: "01/08/2025  2:30PM",
    note: "",
  },
  {
    sn: "04",
    name: "Dianne Russell",
    phone: "9841366889",
    age: 55,
    status: "Presentations",
    response: "08/08/2025",
    note: "",
  },
  {
    sn: "05",
    name: "Ralph Edwards",
    phone: "9840258663",
    age: 29,
    status: "Closing",
    response: "--",
    note: "",
  },
  {
    sn: "06",
    name: "Albert Flores",
    phone: "9840158663",
    age: 39,
    status: "Prospects",
    response: "--",
    note: "",
  },
  {
    sn: "07",
    name: "Brooklyn Simmons",
    phone: "9841257889",
    age: 24,
    status: "Closing",
    response: "--",
    note: "",
  },
  {
    sn: "08",
    name: "Theresa Webb",
    phone: "9840153226",
    age: 60,
    status: "Prospects",
    response: "Call Not Received ",
    note: "",
  },
  {
    sn: "09",
    name: "Marvin McKinney",
    phone: "9485102556",
    age: 58,
    status: "Calls",
    response: "",
    note: "Call Not Received",
  },
  {
    sn: "10",
    name: "Albert Flores",
    phone: "9840158669",
    age: 49,
    status: "Appointment",
    response: "15/08/2025",
    note: "",
  },
];

const getStatusBadge = (status: Prospect["status"]): JSX.Element => {
  switch (status) {
    case "Prospects":
      return <span className="status-badge status-prospects">Prospects</span>;

    case "Calls":
      return <span className="status-badge status-calls">Calls</span>;

    case "Appointment":
      return <span className="status-badge status-appointment">Appointment</span>;

    case "Presentations":
      return <span className="status-badge status-presentations">Presentations</span>;

    case "Closing":
      return <span className="status-badge status-closing">Closing</span>;

    default:
      return <span className="status-badge status-default">{status}</span>;
  }
};

const Status = (): JSX.Element => (
  <>
    <HeaderBar title="Prospect Status" />

    <MainCard title="Project-100 and Status">
      <div className="table-responsive">
        <table className="status-table table align-middle table-borderless">
          <thead className="table border-bottom">
            <tr>
              <th>SN.</th>
              <th>Prospect Name</th>
              <th>Phone No.</th>
              <th>Age</th>
              <th>Status</th>
              <th>Response Date/Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.sn} className="border-bottom">
                <td>{item.sn}</td>
                <td>{item.name}</td>
                <td>{item.phone}</td>
                <td>{item.age}</td>
                <td>{getStatusBadge(item.status)}</td>
                <td>{item.response}</td>
                <td>
                  <button type="button" className="btn btn-link p-0 me-3">
                    Edit
                  </button>
                  <button type="button" className="btn btn-link p-0">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {/* <nav aria-label="Page navigation example">
          <ul className="pagination justify-content-center">
            <li className="page-item disabled">
              <button className="page-link" type="button">
                &lt;
              </button>
            </li>
            <li className="page-item active">
              <button className="page-link" type="button">
                1
              </button>
            </li>
            <li className="page-item">
              <button className="page-link" type="button">
                2
              </button>
            </li>
            <li className="page-item">
              <button className="page-link" type="button">
                3
              </button>
            </li>
            <li className="page-item">
              <button className="page-link" type="button">
                ...
              </button>
            </li>
            <li className="page-item">
              <button className="page-link" type="button">
                8
              </button>
            </li>
            <li className="page-item">
              <button className="page-link" type="button">
                &gt;
              </button>
            </li>
          </ul>
        </nav> */}
    </MainCard>
    <Footer />
  </>
);

export default Status;
