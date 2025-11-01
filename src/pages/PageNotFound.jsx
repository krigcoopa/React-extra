import { Link } from 'react-router'
import { AppConfig } from "../config/AppConfig"
const PageNotFound = () => {
  return (
    <section className='container text-center pt-5'>
        <title>
          { AppConfig.companyName + " | Oops!" }
        </title>
        <h1 className='text-8xl text-amber-300 my-4'>ERROR 404</h1>
        <p className='text-2xl'>The site you tried to reach is either down or doesn't exist - try something else</p>
        <Link className='text-3xl text-amber-300 hover:text-amber-100' to = "/">Take me back!</Link>
    </section>
  )
}

export default PageNotFound