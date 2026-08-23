import React from "react";

import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import DeveloperDetails from "./pages/DeveloperDetails";
import JobDetails from "./pages/JobDetails";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Dashboard */}
        <Route
          path="/"
          element={<Dashboard />}
        />

        {/* Developer Details */}
        <Route
          path="/developers/:developerId"
          element={<DeveloperDetails />}
        />

        {/* Job Details */}
        <Route
          path="/jobs/:jobId"
          element={<JobDetails />}
        />

        {/* Unknown URL */}
        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;