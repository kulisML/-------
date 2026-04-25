import { useEffect, useState } from "react";
import { AdminPage } from "./pages/AdminPage";
import { LandingPage } from "./pages/LandingPage";
import { ParticipantsPage } from "./pages/ParticipantsPage";
import { RegisterPage } from "./pages/RegisterPage";
import { TournamentPage } from "./pages/TournamentPage";

function getRoute() {
  return window.location.hash.replace("#", "") || "home";
}

export function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (route === "register") return <RegisterPage />;
  if (route === "participants") return <ParticipantsPage />;
  if (route === "tournament") return <TournamentPage />;
  if (route === "admin") return <AdminPage />;

  return <LandingPage />;
}
