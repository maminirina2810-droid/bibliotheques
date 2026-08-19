/** @format */
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import Categories from "./Components/Categories";
import ListCategories from "./Components/ListCategories";
import Membres from "./Components/Membres";
import ListeMembres from "./Components/ListeMembres";
import Livres from "./Components/Livres";
import ListLivres from "./Components/ListLivres";
import Emprunter from "./Components/Emprunter";

function App() {
  return (
    <div className='bg-[#D9CFC7] min-h-screen'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/categorie' element={<Categories />} />
          <Route path='/liste/categories' element={<ListCategories />} />
          <Route path='/membre' element={<Membres />} />
          <Route path='/liste/membre' element={<ListeMembres />} />
          <Route path='/livre' element={<Livres />} />
          <Route path='/liste/livre' element={<ListLivres />} />
          <Route path='/emprunter' element={<Emprunter />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
