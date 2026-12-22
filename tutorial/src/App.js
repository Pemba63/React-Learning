import React from "react";

import Header from "./Header";
import Login from "./Login";
import Footer from "./Footer";

import "./App.css";

function App() {
  return (
    <div>

      <main className="main-container">

        <Header />

        <Login />

      </main>

      <Footer />

    </div>
  );
}

export default App;