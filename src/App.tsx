import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Flow from "./pages/Flow";
import { routes, type Scenario, type Screen } from "./flow";

function scenarioRoutes(scenario: Scenario) {
  return Object.entries(routes[scenario]).map(([screen, path]) => ({
    path,
    element: <Flow key={scenario} scenario={scenario} screen={screen as Screen} />,
  }));
}

// The shared parent holds each scenario's draft while its child URL changes.
const router = createBrowserRouter(
  [
    ...(["a", "b", "pp02"] as const).map((scenario) => ({
      element: <Flow.Draft key={scenario} scenario={scenario} />,
      children: scenarioRoutes(scenario),
    })),
    { path: "*", element: <Navigate to="/" replace /> },
  ],
  { basename: "/" },
);

export default function App() {
  return <RouterProvider router={router} />;
}
