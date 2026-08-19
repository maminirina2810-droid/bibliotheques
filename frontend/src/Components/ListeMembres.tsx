/** @format */

import { useEffect, useState } from "react";

interface Membres {
  matricule: number;
  nom: string;
  prenom: string;
  telephone: string;
  addresse: string;
}

function ListeMembres() {
  const [membres, setMembres] = useState<Membres[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalpage, setTotalPage] = useState<number>(1);

  const limit = 7;

  const token = localStorage.getItem("token");

  const Afficher = async () => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/membres?page=${page}&limit=${limit}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();
      setMembres(data.data);
      setTotalPage(data.totalPage);
      console.log(data.data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    Afficher();
  }, [page]);
  return (
    <div className='p-5'>
      <h3 className='text-[#464858] text-2xl font-bold text-center'>
        Listes des membres
      </h3>
      <table className=' w-full text-gray-800'>
        <thead className='bg-blue-500 text-white'>
          <tr>
            <th className='border border-gray-300 p-2'>Matricule</th>
            <th className='border border-gray-300 p-2'>Nom</th>
            <th className='border border-gray-300 p-2'>Prénom</th>
            <th className='border border-gray-300 p-2'>Telephone</th>
            <th className='border border-gray-300 p-2'>Addresse</th>
          </tr>
        </thead>
        <tbody>
          {membres.map((item) => (
            <tr key={item.matricule}>
              <td className='border border-gray-400 p-2'>{item.matricule}</td>
              <td className='border border-gray-400 p-2'>{item.nom} </td>
              <td className='border border-gray-400 p-2'>{item.prenom}</td>
              <td className='border border-gray-400 p-2'>{item.telephone} </td>
              <td className='border border-gray-400 p-2'>{item.addresse} </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className='flex justify-center items-center my-5 gap-5'>
        <button
          className='bg-[#2C5745] text-white p-2 rounded'
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Précendent
        </button>
        <span className='font-bold text-gray-800'>
          {page}/{totalpage}{" "}
        </span>
        <button
          className='bg-[#2C5745] text-white p-2 rounded px-4'
          onClick={() => setPage(page + 1)}
          disabled={page === totalpage}
        >
          Suivants
        </button>
      </div>
    </div>
  );
}

export default ListeMembres;
