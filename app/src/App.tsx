import { Route, Routes } from "react-router-dom";
import Home from "./assets/pages/Home";
import NotFound from "./assets/pages/NotFound";
import Login from "./assets/pages/Login";
import ForgotPassword from "./assets/pages/ForgotPassword";
import ResetPassword from "./assets/pages/ResetPassword";
import Workflow from "./assets/pages/Workflow";
import NewDeal from "./assets/pages/NewDeal";
import EditDeal from "./assets/pages/EditDeal";
import ArchivedDeals from "./assets/pages/ArchivedDeals";
import Pipeline from "./assets/pages/Pipeline";
import Calculator from "./assets/pages/Calculator";
import Stats from "./assets/pages/Stats";
import AuthRequired from "./assets/components/AuthRequired";
import Layout from "./assets/pages/Layout";
import WorkflowIndex from "./assets/pages/WorkflowIndex";
import AdminRequired from "./assets/components/AdminRequired";
import AgentOnly from "./assets/components/AgentOnly";

/**
 * App component that serves as the root of the application. It sets up routing and applies a className for global styling.
 * @param param0
 * @returns
 */

function App({ classN }: { classN: string }) {
  return (
    <div className={classN}>
      {/* Define your routes here */}
      <Routes>
        {/* Public route — no session required */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Routes below require a logged-in session (any role) */}
        <Route element={<AuthRequired />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/workflow" element={<WorkflowIndex />} />
            <Route path="/workflow/:dealId" element={<Workflow />} />
            <Route path="/deals/new" element={<NewDeal />} />
            <Route path="/deals/:dealId/edit" element={<EditDeal />} />
            <Route path="/deals/archived" element={<ArchivedDeals />} />
            {/* Pipeline is an agent's personal view -- admins are redirected Home */}
            <Route element={<AgentOnly />}>
              <Route path="/pipeline" element={<Pipeline />} />
            </Route>
            <Route path="/calculator" element={<Calculator />} />
          </Route>
        </Route>

        {/* Routes below require a logged-in session AND role = 'admin' */}
        <Route element={<AdminRequired />}>
          <Route element={<Layout />}>
            <Route path="/stats" element={<Stats />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
