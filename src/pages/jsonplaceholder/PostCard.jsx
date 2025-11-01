import { Link } from "react-router"

const PostCard = ( { p } ) => {
  return (
        <div className='relative h-60 text-black bg-linear-to-tr from-amber-600 to-amber-100 rounded-xl transform lg:shadow-2xl transition duration-500 hover:scale-y-104 hover:scale-x-102 p-10'>
            <h2 className='text-2xl my-4'>{ p.title } | { p.id }.</h2>
            <p>{ p.body.slice(0, 40) } ...</p>
            <Link to={`/postdetail/${p.id}`} className="hover:text-amber-300">Read more ...</Link>
        </div>
  )
}

export default PostCard