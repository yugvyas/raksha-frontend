import { createBrowserRouter } from "react-router";
import { DaughterLayout } from "./layouts/DaughterLayout";
import { ParentLayout } from "./layouts/ParentLayout";
import { DaughterHome } from "./screens/daughter/Home";
import { DaughterMap } from "./screens/daughter/Map";
import { DaughterCommunity } from "./screens/daughter/Community";
import { DaughterFamily } from "./screens/daughter/Family";
import { SOSActive } from "./screens/daughter/SOSActive";
import { ParentDashboard } from "./screens/parent/Dashboard";
import { OnboardingScreen } from "./screens/Onboarding";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: OnboardingScreen,
  },
  {
    path: "/daughter",
    Component: DaughterLayout,
    children: [
      { index: true, Component: DaughterHome },
      { path: "map", Component: DaughterMap },
      { path: "community", Component: DaughterCommunity },
      { path: "family", Component: DaughterFamily },
      { path: "sos-active", Component: SOSActive },
    ],
  },
  {
    path: "/parent",
    Component: ParentLayout,
    children: [
      { index: true, Component: ParentDashboard },
    ],
  },
]);
