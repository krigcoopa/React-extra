import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import Error from "../../components/Error";
import Title from "../../components/Title";
import useRequestData from "../../hooks/useRequestData";

const Starships = () => {
  const { makeRequest, isLoading, data, error } = useRequestData();

  const [page, setPage] = useState(1)

  useEffect(() => {
    makeRequest("https://swapi.py4e.com/api/starships/?page=" + page, "GET");
  }, [page]);

  return (
    <section>
      <Title>Starships from SWAPI</Title>

      <div className='flex my-10 justify-center gap-6'>
                <button 
                onClick={ () => setPage(page - 1) } 
                disabled={ !data?.previous || isLoading} 
                className='rounded bg-amber-600 w-25 py-2 font-bold text-white hover:bg-amber-400 disabled:bg-gray-500 disabled:cursor-not-allowed cursor-pointer'>
                    &larr; Previous
                </button>
                <p className='w-10 text-center py-2 text-black bg-gray-100 rounded-md'>{isLoading || page}</p>
                <button 
                onClick={ () => setPage(page + 1) } 
                disabled={ !data?.next || isLoading } 
                className='rounded bg-amber-600 w-25 py-2 font-bold text-white hover:bg-amber-400 disabled:bg-gray-500 disabled:cursor-not-allowed cursor-pointer'>
                    Next &rarr;
                </button>
            </div>

      {isLoading && <Loader />}
      {error && <Error />}

      <div className="grid mt-5 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {
          data && data.results.map( s =>
            <div key={ s.name } className="relative border-white/50 bg-linear-to-bl from-slate-900 from-20% to-slate-950 rounded-xl shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl p-10">
              <h2 className='text-4xl my-4'>{ s.name }</h2>
              <ul>
                <li>Model: { s.model }</li>
                <li>Manufacturer: { s.manufacturer }</li>
                <li>Cost: { s.cost_in_credits }</li>
                <li>Length: { s.length } m</li>
                <li>Max atmosphering speed: { s.max_atmosphering_speed } km/h</li>
              </ul>
            </div>
          )
        }
        
      </div>
    </section>
  );
};

export default Starships;
