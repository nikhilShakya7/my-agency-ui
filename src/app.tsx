import "./app.scss";
import AppRoutes from "@/routes/app-routes";

const App = (): JSX.Element => (
  <div className="app-shell">
    <main className="app-shell__content">
      <AppRoutes />
    </main>
  </div>
);

export default App;
