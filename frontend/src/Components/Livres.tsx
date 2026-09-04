/** @format */
interface Categories {
  id: number;
  nom: string;
}

import { useEffect, useState } from "react";

const Livres = () => {
  const [code, setCode] = useState<number>();
  const [titre, setTitre] = useState("");
  const [auteur, setAuteur] = useState("");
  const [type, setType] = useState<number>(0);
  const [quantite, setQuantite] = useState<number>();
  const [categories, setCategories] = useState<Categories[]>([]);
  const [message, setMessage] = useState<null | string>(null);

  const token = localStorage.getItem("token");

  const Categories = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/categories");
      const data = await response.json();
      setCategories(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const AjouterLivres = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/livres", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          code_livre: code,
          titre,
          auteur,
          categories_id: type,
          quantite,
        }),
      });
      const donnees = await res.json();

      if (res.ok) {
        setMessage(donnees.message);
        console.log(donnees);
        return;
      } else {
        setMessage(donnees.message);
        return;
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    Categories();
  }, []);
  return (
    <div className='shadow-md w-1/2 mx-auto my-20 p-3'>
      <h3 className='text-orange-500 text-2xl font-bold text-center my-3'>
        Formulaire Ajouter un livre
      </h3>
      <form action='' className='flex flex-col gap-3' onSubmit={AjouterLivres}>
        <input
          type='number'
          placeholder='Code'
          value={code}
          onChange={(e) => setCode(Number(e.target.value))}
          className='border border-gray-300 p-2 rounded w-full'
        />
        <input
          type='text'
          placeholder='Titre'
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          className='border border-gray-300 p-2 rounded w-full'
        />
        <input
          type='text'
          placeholder='Auteur'
          value={auteur}
          onChange={(e) => setAuteur(e.target.value)}
          className='border border-gray-300 p-2 rounded w-full'
        />
        <select
          value={type}
          onChange={(e) => setType(Number(e.target.value))}
          className='border border-gray-300 p-2 rounded w-full'
        >
          {categories.map((categorie) => (
            <option value={categorie.id} key={categorie.id}>
              {categorie.nom}
            </option>
          ))}
        </select>
        <input
          type='number'
          placeholder='Quantité'
          value={quantite}
          onChange={(e) => setQuantite(Number(e.target.value))}
          className='border border-gray-300 p-2 rounded w-full'
        />
        <button className='bg-orange-500 text-white p-2 w-full rounded'>
          Ajouter un livre
        </button>
        {message && (
          <p className='text-gray-800 text-lg text-center'>{message}</p>
        )}
      </form>
    </div>
  );
};

export default Livres;
