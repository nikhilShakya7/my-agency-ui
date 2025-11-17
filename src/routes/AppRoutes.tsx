import { Navigate, Route, Routes } from "react-router-dom";

import AgencyActivityManagement from "pages/AgencyActivityManagement/AgencyActivityManagement";
import Home from "pages/Home/Home";
import MyIncomePlan from "pages/MyIncomePlan/MyIncomePlan";
import PersonalDetail from "pages/PersonalDetail/PersonalDetail";
import Project100 from "pages/Project100/Project100";
import Status from "pages/Status/Status";

const AppRoutes = (): JSX.Element => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/income-plan" element={<MyIncomePlan />} />
    <Route path="/project-100" element={<Project100 />} />
    <Route path="/agency-activity" element={<AgencyActivityManagement />} />
    <Route path="/status" element={<Status />} />
    <Route path="/personal-detail" element={<PersonalDetail />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
