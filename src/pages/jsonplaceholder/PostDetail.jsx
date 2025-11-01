import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import useRequestData from '../../hooks/useRequestData'
import Loader from '../../components/Loader'
import Error from '../../components/Error'
import Title from '../../components/Title'

const PostDetail = () => {
    const { postId } = useParams()

    const { makeRequest, isLoading, data, error } = useRequestData()

    useEffect( () => {
        makeRequest("https://jsonplaceholder.typicode.com/posts/" + postId )
    }, [] )

    return (
        <div className='relative border border-amber-300/20 rounded-xl shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-3xl p-10'>
            <Title>Details about chosen post</Title>
            { isLoading && <Loader /> }
            { error && <Error /> }

            { data &&
                <div>
                    <p className='text-3xl py-5'>{ data.id }.</p>
                    <h2 className='text-2xl pb-2'>{ data.title }</h2>
                    <p className='pb-5'>{ data.body }</p>
                    <p>Written by user with ID: { data.userId }</p>
                    <Link to="/posts" className='inline-block px-4 py-2 mt-5 mb-10 font-bold text-white bg-amber-600 rounded-md hover:bg-amber-400'>
                        Back to overview
                    </Link>
                </div>
            }
        </div>
    )
}

export default PostDetail