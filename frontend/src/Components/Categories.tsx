/** @format */

import { useState } from "react";
import { Link } from "react-router-dom";

function Categories() {
  const [nom, setNom] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const AddCategories = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (nom.trim() === "") {
      setMessage("Veuillez saisir le champ!");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nom }),
      });
      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setNom("");
        return;
      }
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className='py-20'>
      <div className='bg-[#EFE9E3] w-1/2 shadow p-5 rounded-2xl mx-auto '>
        <h3 className='text-[#8FA28A] text-2xl text-center my-3'>
          Ajouter un catégorie!
        </h3>
        <form
          action=''
          className='flex flex-col gap-5'
          onSubmit={AddCategories}
        >
          <input
            type='text'
            placeholder='Entez un catégorie...'
            className='text-gray-600 p-2 rounded border border-gray-300 w-full'
            value={nom}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setNom(e.target.value)
            }
          />
          <button className='bg-blue-500 p-2 rounded text-white w-full'>
            Ajouter
          </button>
          <Link to='/liste/categories' className='text-[#132440] text-center '>
            Voir les listes des catégories
          </Link>
          {message && <p className='text-center'>{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default Categories;
