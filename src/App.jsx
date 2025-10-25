import React from "react";
import ProfileContainer from "./components/ProfileContainer";

function App() {
  return (
    <div className="app-root">
      <h1 style={{ textAlign: "center" }}>User Profile</h1>
      <ProfileContainer />
    </div>
  );
}

export default App;