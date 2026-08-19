/** @format */
import { useState } from "react";
import { Link } from "react-router-dom";
function Emprunter() {
  const [date1, setDate1] = useState<string>("");
  const [date2, setDate2] = useState<string>("");
  const [code, setCode] = useState<number>();
  const [telephone, setTelephone] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const AddEmprunt = async (e: React.FormEvent<HTMLInputElement>) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`http://localhost:3000/api/emprunter`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          date_emprunt: date1,
          date_retour: date2,
          livre_code: code,
          tel_membre: telephone,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message);
        console.log(data);
        return;
      }
      setMessage(data.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='py-10'>
      <div className='w-1/2 shadow-2xl px-5 rounded-2xl mx-auto py-10 bg-gray-50'>
        <form action='' className='flex flex-col gap-3' onSubmit={AddEmprunt}>
          <label>Date d'Emprunt</label>
          <input
            type='date'
            className='border border-gray-500 p-2 rounded'
            value={date1}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setDate1(e.target.value)
            }
          />
          <label>Date de retour</label>
          <input
            type='date'
            className='border border-gray-500 p-2 rounded'
            value={date2}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setDate2(e.target.value)
            }
          />
          <input
            type='number'
            placeholder='Entrez le code de livre'
            className='border border-gray-500 p-2 rounded'
            value={code}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setCode(Number(e.target.value))
            }
          />
          <input
            type='text'
            className='border border-gray-500 p-2 rounded'
            placeholder='Entrez le numéro télephone'
            value={telephone}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setTelephone(e.target.value)
            }
          />
          <button className='text-white bg-[#3368A0] p-2 rounded'>
            Emprunter
          </button>
          <Link to='/' className='text-gray-700 text-center mt-2'>
            Voir les listes des Empruntes
          </Link>
          {message && <p className='text-center '>{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default Emprunter;
