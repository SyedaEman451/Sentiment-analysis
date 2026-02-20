import { useState } from "react";
import SplashScreen from "./components/SplashScreen";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [showDash, setShowDash] = useState(false);

  return (
    <>
      {!showDash && <SplashScreen onEnter={() => setShowDash(true)} />}
      {showDash && <Dashboard />}
    </>
  );
}


