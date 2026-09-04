/** @format */

import { useState } from "react";

const Membres = () => {
  const [matricule, setMatricule] = useState<string>("");
  const [nom, setNom] = useState<string>("");
  const [prenom, setPrenom] = useState<string>("");
  const [telephone, setTelephone] = useState<string>("");
  const [addresse, setAddresse] = useState<string>("");
  const [message, setMessage] = useState<string | null>(null);

  const token = localStorage.getItem("token");

  const AddMembres = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (matricule.trim() === "" || nom.trim() === "" || prenom.trim() === "") {
      setMessage("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/membres", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          matricule,
          nom,
          prenom,
          telephone,
          addresse,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setMatricule("");
        setNom("");
        setPrenom("");
        setTelephone("");
        setAddresse("");
      } else {
        setMessage(data.message || "Une erreur est survenue.");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='shadow-md p-2 w-1/2 mx-auto my-10'>
      <form action='' className='flex flex-col gap-4' onSubmit={AddMembres}>
        <input
          type='text'
          placeholder='Entrez le matricule...'
          value={matricule}
          onChange={(e) => setMatricule(e.target.value)}
          className='border border-gray-300 p-2 rounded w-full'
        />
        <input
          type='text'
          placeholder='Entrez le nom...'
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className='border border-gray-300 p-2 rounded w-full'
        />
        <input
          type='text'
          placeholder='Entrez le prénom...'
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          className='border border-gray-300 p-2 rounded w-full'
        />
        <input
          type='text'
          placeholder='Entrez le téléphone...'
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          className='border border-gray-300 p-2 rounded w-full'
        />
        <input
          type='text'
          placeholder="Entrez l'adresse..."
          value={addresse}
          onChange={(e) => setAddresse(e.target.value)}
          className='border border-gray-300 p-2 rounded w-full'
        />
        <button
          type='submit'
          className='bg-orange-500 text-white p-2 rounded w-full'
        >
          Ajouter un membre
        </button>
        {message && <p className='text-center text-lg'>{message}</p>}
      </form>
    </div>
  );
};

export default Membres;
