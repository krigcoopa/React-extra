import { useEffect, useState } from 'react'
import PostCard from './PostCard'
import useRequestData from '../../hooks/useRequestData'
import Loader from '../../components/Loader'
import Error from '../../components/Error'
import Title from '../../components/Title'

const Posts = () => {
    const { makeRequest, isLoading, data, error } = useRequestData()

    const [currentStartIndex, setCurrentStartIndex] = useState(0)

    useEffect( () => {
        makeRequest("https://jsonplaceholder.typicode.com/posts", "GET")
    }, [])

    return (
        <section>
            <Title>Here are the posts from JSONPlaceholder</Title>
            
            <div className='flex my-10 justify-center gap-6'>
                <button 
                onClick={ () => setCurrentStartIndex(currentStartIndex - 9) } 
                disabled={currentStartIndex <= 0 } 
                className='rounded bg-amber-600 w-25 py-2 font-bold text-white hover:bg-amber-400 disabled:bg-gray-500 disabled:cursor-not-allowed cursor-pointer'>
                    &larr; Previous
                </button>
                <p className='w-10 text-center py-2 text-black bg-gray-100 rounded-md'>{currentStartIndex / 9 + 1}</p>
                <button 
                onClick={ () => setCurrentStartIndex(currentStartIndex + 9) } 
                disabled={currentStartIndex >= data?.length-9} 
                className='rounded bg-amber-600 w-25 py-2 font-bold text-white hover:bg-amber-400 disabled:bg-gray-500 disabled:cursor-not-allowed cursor-pointer'>
                    Next &rarr;
                </button>
            </div>

            { isLoading && <Loader /> }
            { error && <Error /> }

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                

                {
                    data && data.slice(currentStartIndex, currentStartIndex + 9).map(p => 
                        <PostCard key={ p.id } p={ p } />
                    )
                }
            </div>
        </section>
    )
}

export default Posts