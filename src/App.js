import React from "react";
import MyIncomePlan from "./pages/myIncomePlan/myIncomePlan";
import AgencyActivityManagement from "./pages/agency-activity-management/agency-activity-management";
import ProjectStatusTable from "./pages/status/status";
import PersonalDetails from "./pages/personal-detail/personalDetail";
import Movies from "./movies/movies";
import Project100Form from "./pages/project-100/project-100";

const App = () => {
  return (
    <div>
      <MyIncomePlan />
      <Project100Form />
      <AgencyActivityManagement />
      <ProjectStatusTable />
      <PersonalDetails />
      {/* <Movies /> */}
    </div>
  );
};

export default App;
