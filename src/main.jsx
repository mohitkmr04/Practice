import React from "react";
import { createRoot } from "react-dom/client";
import ReactDOM from "react-dom/client";
import './style.css'; // Make sure this matches your file name exactly
import {Footer as Ft} from "./pages/Footer";
import Middle from "./pages/Footer";
import Header from "./pages/Header";
import Bdy from "./pages/Body";
import Card from "./pages/Card";

const App = () => {
  return (
    <div className="font-sans bg-slate-50 my-5 mx-auto p-6 max-w-[750px] rounded-xl shadow-lg">
      <Card />
      <Header />
      <Bdy />
      <Middle/>
      <Ft/>
    </div>
  );
};


const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(<App />);
