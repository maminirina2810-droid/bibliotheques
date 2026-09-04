/** @format */

import { useState } from "react";

const Register = () => {
  const [nom, setNom] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [role, setRole] = useState<string>("User");
  const [password, setPassword] = useState<string>("");
  const [message, setMessage] = useState<string | null>(null);

  const HandleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nom || !email || !role || !password) {
      setMessage("Veuillez remplir tous les champs.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nom, email, role, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message);
        setNom("");
        setEmail("");
        setRole("User");
        setPassword("");
        return;
      }
      setMessage(data.message);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className='shadow-md p-5 mx-auto my-20 w-1/2'>
      <h3 className='text-blue-500 text-2xl text-center my-3'>Inscription</h3>
      <form action='' className='flex flex-col gap-3' onSubmit={HandleSubmit}>
        <input
          type='text'
          placeholder='Entrez votre nom...'
          className='text-gray-500 p-2 border border-gray-300 w-full rounded'
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <input
          type='text'
          placeholder='Entrez votre email...'
          className='text-gray-500 p-2 border border-gray-300 w-full rounded'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <select
          className='text-gray-500 p-2 border border-gray-300 w-full rounded'
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value='admin' disabled>
            Admin
          </option>
          <option value='User'>User</option>
        </select>
        <input
          type='password'
          placeholder='Entrez votre mot de passe...'
          className='text-gray-500 p-2 border border-gray-300 w-full rounded'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type='submit'
          className='bg-blue-500 p-2 rounded w-full text-white'
        >
          Inscription
        </button>
        {message && (
          <p className='text-gray-500 text-center text-lg'>{message}</p>
        )}
      </form>
    </div>
  );
};

export default Register;
