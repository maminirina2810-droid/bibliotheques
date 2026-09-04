/** @format */

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);

  const navigate = useNavigate();

  const HandleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      setMessage(data.message);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className='shadow-md w-1/2 mx-auto my-20 p-5'>
      <h3 className='text-blue-500 text-2xl text-center'>Connexion</h3>
      <form action='' className='flex flex-col gap-3' onSubmit={HandleSubmit}>
        <input
          type='email'
          placeholder='Entrez votre addresse email...'
          className='text-gray-400 p-2 rounded border border-gray-200 w-full'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type='password'
          placeholder='Entrez votre mot de passe...'
          className='text-gray-400 p-2 rounded border border-gray-200 w-full'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type='submit'
          className='bg-blue-500 p-2 rounded text-white w-full'
        >
          Connexion
        </button>
        {message && (
          <p className='text-lg text-center text-gray-500'>{message}</p>
        )}
      </form>
    </div>
  );
};

export default Login;
