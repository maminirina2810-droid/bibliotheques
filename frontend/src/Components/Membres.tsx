/** @format */

import { useState } from "react";
import { Link } from "react-router-dom";

function Membres() {
  const [form, setForm] = useState({
    matricule: "",
    nom: "",
    prenom: "",
    telephone: "",
    addresse: "",
  });
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const AddMembres = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/membres", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      console.log(data);

      if (!response.ok) {
        setMessage(data.error);
        return;
      }
      setMessage(data.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='py-15'>
      <div className='shadow-2xl p-5 w-1/2 bg-gray-100 m-auto rounded-2xl'>
        <h3 className='text-[#7CD5C7] text-center text-2xl font-bold my-4'>
          Ajouter des membres
        </h3>
        <form action='' className='flex flex-col gap-3' onSubmit={AddMembres}>
          <input
            type='number'
            placeholder='Entrez un nom...'
            className='border border-gray-400 p-2 rounded w-full'
            name='matricule'
            value={form.matricule}
            onChange={HandleChange}
          />
          <input
            type='text'
            placeholder='Entrez un nom...'
            className='border border-gray-400 p-2 rounded w-full'
            name='nom'
            value={form.nom}
            onChange={HandleChange}
          />
          <input
            type='text'
            placeholder='Entrez un prénom...'
            className='border border-gray-400 p-2 rounded w-full'
            name='prenom'
            value={form.prenom}
            onChange={HandleChange}
          />
          <input
            type='text'
            placeholder='Entrez un telephone...'
            className='border border-gray-400 p-2 rounded w-full'
            name='telephone'
            value={form.telephone}
            onChange={HandleChange}
          />
          <input
            type='text'
            placeholder='Entrez un addresse...'
            className='border border-gray-400 p-2 rounded w-full'
            name='addresse'
            value={form.addresse}
            onChange={HandleChange}
          />
          <button
            className='bg-[#7CD5C7] text-white p-2 w-full rounded'
            type='submit'
          >
            Ajouter
          </button>
          <Link to='/liste/membre' className='text-center text-gray-700'>
            Listes membres
          </Link>
          {message && <p className='text-center'>{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default Membres;
