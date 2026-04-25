import { useEffect, useState } from "react";
import { ChatAssistant } from "./components/ChatAssistant";
import { AdminPage } from "./pages/AdminPage";
import { LandingPage } from "./pages/LandingPage";
import { ParticipantsPage } from "./pages/ParticipantsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { RegisterPage } from "./pages/RegisterPage";
import { TeamFormationPage } from "./pages/TeamFormationPage";
import { TournamentPage } from "./pages/TournamentPage";
import { VenueMapPage } from "./pages/VenueMapPage";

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

  const page =
    route === "register" ? <RegisterPage /> :
    route === "participants" ? <ParticipantsPage /> :
    route === "tournament" ? <TournamentPage /> :
    route === "admin" ? <AdminPage /> :
    route === "venue" ? <VenueMapPage /> :
    route === "teams" ? <TeamFormationPage /> :
    route === "profile" ? <ProfilePage /> :
    <LandingPage />;

  return (
    <>
      {page}
      <ChatAssistant />
    </>
  );
}
