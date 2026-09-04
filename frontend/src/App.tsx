/** @format */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Membres from "./Components/Membres";
import Dashboard from "./Components/Dashboard";
import Livres from "./Components/Livres";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/membres' element={<Membres />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/livres' element={<Livres />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
