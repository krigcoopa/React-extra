import { useEffect, useState } from 'react'
import Loader from '../../components/Loader'
import Error from '../../components/Error'
import useRequestData from '../../hooks/useRequestData'
import Title from '../../components/Title'

const Todos = () => {

    const { makeRequest, isLoading, data, error } = useRequestData()

    const [showCompleted, setShowCompleted] = useState(null)

    useEffect( () => {
        makeRequest("https://jsonplaceholder.typicode.com/todos", "GET")
    }, [])

    return (
        <section>
            <Title>Todos from JSONPlaceholder</Title>

            <section className='flex justify-center gap-5 font-bold text-white mb-10'>
                <button onClick={ () => setShowCompleted(false) }
                className='inline-block w-40 py-2 rounded bg-rose-500 hover:bg-rose-700 cursor-pointer'>
                    Show uncompleted
                </button>
                <button onClick={ () => setShowCompleted(true) }
                className='inline-block w-40 py-2 rounded bg-emerald-500 hover:bg-emerald-700 cursor-pointer'>
                    Show completed
                </button>
                <button onClick={ () => setShowCompleted(null) }
                className='inline-block w-40 py-2 rounded bg-blue-500 hover:bg-blue-700 cursor-pointer'>
                    Show all
                </button>
            </section>

            { isLoading && <Loader /> }
            { error && <Error /> }

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                {
                    data && data.filter(t => t.completed === showCompleted || showCompleted === null).map( t => 
                        <div key={ t.id } className={`relative border-8 ${ t.completed ? "border-emerald-400" : "border-rose-400" } bg-slate-100 text-black rounded-xl shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl p-10`}>
                            <h2 className='text-4xl my-4'>{ t.completed ? "Good" : "Not good" } | { t.title } </h2>
                            <p>{ t.completed.toString() }</p>
                        </div>
                    )
                }
            </div>
        </section>
    )
}

export default Todos