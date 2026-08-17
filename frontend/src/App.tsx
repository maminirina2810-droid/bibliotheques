/** @format */
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import Categories from "./Components/Categories";
import ListCategories from "./Components/ListCategories";
function App() {
  return (
    <div className='bg-[#D9CFC7] min-h-screen'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/categorie' element={<Categories />} />
          <Route path='/liste/categories' element={<ListCategories />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
