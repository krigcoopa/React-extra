import { useState } from "react";
import { NavLink } from "react-router";
import { AppConfig } from "../config/AppConfig";

const Navbar = () => {
  const [ showMenu, setShowMenu ] = useState( false )
  
  return (
    <nav className="container mx-auto py-4">
      <div className="flex items-center justify-between">
        <div className="text-3xl font-bold">
            { AppConfig.companyName }
        </div>
        <button onClick={ () => setShowMenu( !showMenu ) } className="cursor-pointer lg:hidden">
            &#9776;
        </button>
        <menu className={ `absolute top-0 pt-10 flex h-screen  w-1/2 flex-col gap-7 uppercase sm:w-1/4 lg:static lg:h-auto lg:w-auto lg:flex-row lg:gap-8 ${ showMenu === true ? "left-0" : "-left-full" } pl-5 bg-gray-900/95 transition-all duration-1000 lg:bg-transparent z-10`}>
          <li>
            <NavLink to="/" className={(navData) => navData.isActive ? 'bg-amber-600 text-white font-semibold rounded-md px-5 py-2 shadow-sm transition-colors duration-300 ease-in-out' : '' }>Home</NavLink>
          </li>
          <li >
            <NavLink to="/about" className={(navData) => navData.isActive ? 'bg-amber-600 text-white font-semibold rounded-md px-5 py-2 shadow-sm transition-colors duration-300 ease-in-out' : '' }>About</NavLink>
          </li>
          <li>
            <NavLink to="/news" className={(navData) => navData.isActive ? 'bg-amber-600 text-white font-semibold rounded-md px-5 py-2 shadow-sm transition-colors duration-300 ease-in-out' : '' }>News</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={(navData) => navData.isActive ? 'bg-amber-600 text-white font-semibold rounded-md px-5 py-2 shadow-sm transition-colors duration-300 ease-in-out' : '' }>Contact</NavLink>
          </li>
          <li className="relative group">
            ⮟ Api dropdown
            <ul className="w-auto lg:hidden lg:group-hover:block lg:absolute lg:bg-gray-900 whitespace-nowrap">
              <li className="lg:text-center lg:p-0 pl-5">
                <NavLink to="/posts" className={(navData) => navData.isActive ? 'bg-amber-600 text-white font-semibold lg:w-35 lg:p-0 px-5 py-1 shadow-sm transition-colors duration-300 ease-in-out lg:block' : 'lg:w-35 lg:block lg:border-b lg:border-amber-300' }>Posts</NavLink>
              </li>
              <li className="lg:text-center lg:p-0 pl-5">
                <NavLink to="/todos" className={(navData) => navData.isActive ? 'bg-amber-600 text-white font-semibold lg:w-35 lg:p-0 px-5 py-1 shadow-sm transition-colors duration-300 ease-in-out lg:block' : 'lg:w-35 lg:block lg:border-b lg:border-amber-300' }>Todos</NavLink>
              </li>
              <li className="lg:text-center lg:p-0 pl-5">
                <NavLink to="/starships" className={(navData) => navData.isActive ? 'bg-amber-600 text-white font-semibold lg:w-35 lg:p-0 px-5 py-1 shadow-sm transition-colors duration-300 ease-in-out lg:block' : 'lg:w-35 lg:block' }>Starships</NavLink>
              </li>
            </ul>
            
          </li>
        </menu>
      </div>
    </nav>
  );
};

export default Navbar;
