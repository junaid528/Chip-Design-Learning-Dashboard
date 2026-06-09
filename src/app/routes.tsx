import { createBrowserRouter } from "react-router";
import Login from "./screens/Login";
import Onboarding from "./screens/Onboarding";
import Dashboard from "./screens/Dashboard";
import LearningRoadmap from "./screens/LearningRoadmap";
import LearningModule from "./screens/LearningModule";
import ProjectWorkspace from "./screens/ProjectWorkspace";
import SimulationDashboard from "./screens/SimulationDashboard";
import VerificationCenter from "./screens/VerificationCenter";
import Analytics from "./screens/Analytics";
import Community from "./screens/Community";
import Profile from "./screens/Profile";
import MainLayout from "./components/MainLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/onboarding",
    element: <Onboarding />,
  },
  {
    path: "/app",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "roadmap",
        element: <LearningRoadmap />,
      },
      {
        path: "learn/:moduleId",
        element: <LearningModule />,
      },
      {
        path: "projects",
        element: <ProjectWorkspace />,
      },
      {
        path: "simulation",
        element: <SimulationDashboard />,
      },
      {
        path: "verification",
        element: <VerificationCenter />,
      },
      {
        path: "analytics",
        element: <Analytics />,
      },
      {
        path: "community",
        element: <Community />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
]);
