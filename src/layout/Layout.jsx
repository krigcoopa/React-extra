import { Outlet  } from 'react-router'
import Header from './Header'
import Footer from './Footer'

const Layout = () => {
  return (
    <section className='container min-h-screen mx-auto text-amber-300 px-4'>
        <Header />
        <main className='py-15'>
            <Outlet />
        </main>
        <Footer />
    </section>
  )
}

export default Layout