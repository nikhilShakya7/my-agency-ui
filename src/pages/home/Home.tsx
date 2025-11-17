import { Link } from "react-router-dom";

import Footer from "@/components/common/footer/footer";
import HeaderBar from "@/components/common/header-bar/header-bar";
import MainCard from "@/components/common/main-card/main-card";

import "./home.scss";

type HomeLink = {
  title: string;
  description: string;
  to: string;
};

const homeLinks: HomeLink[] = [
  {
    title: "My Income Plan",
    description: "Capture dreams, timelines and monthly expenses.",
    to: "/income-plan",
  },
  {
    title: "Project 100",
    description: "Build your personal prospecting list and remarks.",
    to: "/project-100",
  },
  {
    title: "Agency Activity",
    description: "Quick links to common agency workflows and tools.",
    to: "/agency-activity",
  },
  {
    title: "Prospect Status",
    description: "Track pipeline progress across all prospects.",
    to: "/status",
  },
  {
    title: "Personal Detail",
    description: "View detail profile and actions for a client.",
    to: "/personal-detail",
  },
];

const Home = (): JSX.Element => (
  <div className="home-page bg-light min-vh-100 py-3">
    <HeaderBar title="Dashboard" linkText="Dashboard" linkHref="/" />
    <MainCard title="Available Modules" className="home-card">
      <div className="row g-4">
        {homeLinks.map((link) => (
          <div className="col-md-4 col-sm-6" key={link.to}>
            <Link to={link.to} className="home-card__link card h-100 text-decoration-none">
              <div className="card-body">
                <h5 className="card-title">{link.title}</h5>
                <p className="card-text text-muted">{link.description}</p>
                <span className="stretched-link" aria-hidden="true" />
              </div>
            </Link>
          </div>
        ))}
      </div>
    </MainCard>
    <Footer />
  </div>
);

export default Home;
