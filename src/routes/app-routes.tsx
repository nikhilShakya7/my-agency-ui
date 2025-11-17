import { Navigate, Route, Routes } from "react-router-dom";

import AgencyActivityManagement from "@/pages/agency-activity-management/agency-activity-management";
import Home from "@/pages/home/home";
import MyIncomePlan from "@/pages/my-income-plan/my-income-plan";
import PersonalDetail from "@/pages/personal-detail/personal-detail";
import Project100 from "@/pages/project-100/project-100";
import Status from "@/pages/status/status";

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
