/** @format */

import { useEffect, useState } from "react";

interface Category {
  id: number;
  nom: string;
}

function ListCategories() {
  const [categories, setCategories] = useState<Category[]>([]);

  const Liste = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/categories");
      const data = await response.json();
      console.log(data.data);

      setCategories(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    Liste();
  }, []);
  return (
    <div className='py-10'>
      <h3 className='text-blue-500 text-center text-2xl my-5'>
        Listes des catégories!
      </h3>
      <table className='w-1/2 mx-auto'>
        <thead className='bg-blue-500 border border-gray-600'>
          <tr>
            <th className='text-white text-center p-3'>Numéro</th>
            <th className='text-white text-center p-3'>Catégories</th>
          </tr>
        </thead>
        <tbody className='border border-gray-600'>
          {categories.map((item) => (
            <tr key={item.id}>
              <td className='text-center border border-gray-600 p-2'>
                {item.id}
              </td>
              <td className='text-center border border-gray-600 p-2'>
                {item.nom}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListCategories;
