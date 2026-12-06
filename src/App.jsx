import React from "react";
import Welcome from "./Component/Welcome";
import Center from "./Component/Center";
import Student from "./Component/Student";
import "./App.css";

import aliPhoto from "./images/ali.jpg";
import saraPhoto from "./images/sara.png";

function App() {
  return (
    <div>
      <h1>Code update</h1>
      <Welcome />
      <Center />
      <Student name="Ali Khan" email="ali@example.com" rollNo="101" photo={aliPhoto} />
      <Student name="Sara Ahmed" email="sara@example.com" rollNo="102" photo={saraPhoto} />
    </div>
  );
}

export default App;


