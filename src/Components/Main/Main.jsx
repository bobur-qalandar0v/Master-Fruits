import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { Route, Routes } from "react-router-dom";
import { routes } from "../../constants/routes";

function Main() {
  return (
    <div className="Main">
      <Header />
      <main className="main">
        <Routes>
          {routes.map((item) => (
            <Route key={item.id} path={item.path} element={item.element} />
          ))}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default Main;
