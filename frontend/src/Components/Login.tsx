/** @format */

import { useState } from "react";
import { useNavigate } from "react-router";

function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const navigate = useNavigate();

  const Connexion = async (e: React.FormEvent<HTMLFormElement>) => {
    if (!email.trim() || !password.trim()) {
      setMessage("Veuillez remplir tous les champs.");
    }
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
      if (response.ok) {
        setMessage(data.message);
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
        return;
      }
    } catch (error) {
      console.error("Erreur lors de la connexion:", error);
    }
  };
  return (
    <div className='py-10'>
      <form
        className='flex flex-col gap-4 w-1/2 shadow-md p-4 rounded-md mx-auto bg-white'
        onSubmit={Connexion}
      >
        <h3 className='text-[#6EADBC] text-2xl text-center'>Login</h3>
        <input
          type='text'
          placeholder='Addresse email'
          className='border border-gray-200 p-2 rounded'
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setEmail(e.target.value)
          }
        />
        <input
          type='password'
          placeholder='Mot de passe'
          className='border border-gray-200 p-2 rounded'
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPassword(e.target.value)
          }
        />
        <button className='bg-blue-500 p-2 rounded text-white'>
          Connexion
        </button>
        {message && <p className='text-red-500 text-center'>{message}</p>}
      </form>
    </div>
  );
}

export default Login;
