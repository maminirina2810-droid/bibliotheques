/** @format */
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Category {
  id: number;
  nom: string;
}

function Livres() {
  const [code, setCode] = useState<number>();
  const [titre, setTitre] = useState<string>("");
  const [quantite, setQuantite] = useState<number>();
  const [categories, setCategories] = useState<number>();
  const [auteur, setAuteur] = useState<string>("");
  const token = localStorage.getItem("token");
  const [tous, setTous] = useState<Category[]>([]);

  const AddLivre = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/livre", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          code_livre: code,
          titre,
          quantite,
          categories_id: categories,
          auteur,
        }),
      });
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  const AfficherCategories = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/categories");
      const data = await res.json();
      console.log(data.data);
      setTous(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    AfficherCategories();
  }, []);

  return (
    <div className='py-10'>
      <div className='shadow-2xl p-3 w-1/2 mx-auto py-5 bg-gray-100 rounded-2xl'>
        <form
          action=''
          className='flex flex-col gap-3 w-full p-5'
          onSubmit={AddLivre}
        >
          <h3 className='text-blue-500 text-2xl text-center'>
            Ajouter un livre
          </h3>
          <input
            type='number'
            placeholder='Entrez le code du livre'
            className='border border-gray-400 p-2 rounded'
            value={code}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setCode(Number(e.target.value))
            }
          />
          <input
            type='text'
            placeholder='Entrez le code du titre'
            className='border border-gray-400 p-2 rounded'
            value={titre}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setTitre(e.target.value)
            }
          />
          <input
            type='number'
            placeholder='Entrez le  quantite'
            className='border border-gray-400 p-2 rounded'
            value={quantite}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setQuantite(Number(e.target.value))
            }
          />
          <select
            className='border border-gray-400 p-2 rounded'
            value={categories}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setCategories(Number(e.target.value))
            }
          >
            <option value=''>--choisir une catégorie--</option>

            {tous.map((item, index) => (
              <option value={item.id} key={index}>
                {item.nom}
              </option>
            ))}
          </select>
          <input
            type='text'
            placeholder='Entrez l"auteur'
            className='border border-gray-400 p-2 rounded'
            value={auteur}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setAuteur(e.target.value)
            }
          />
          <button className='bg-[#7CD5C7] text-white p-2 w-full'>
            Ajouter un livre
          </button>
          <Link to='/liste/livre' className='text-center text-gray-800'>
            Voir les listes des livres
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Livres;
