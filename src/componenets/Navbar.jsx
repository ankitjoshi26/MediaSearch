import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-5 py-6 px-6 bg-(--c2)">
      
      {/* Logo */}
      <Link 
        className="text-2xl font-medium" 
        to="/"
      >
        MediaSearch
      </Link>


      {/* Links */}
      <div className="flex flex-col sm:flex-row gap-4 items-center w-full sm:w-auto">
        
        <Link 
          className="text-base font-medium bg-(--c4) text-(--c1) rounded py-2 px-6 w-full sm:w-auto text-center active:scale-95" 
          to="/"
        >
          Search
        </Link>


        <Link 
          className="text-base font-medium bg-(--c4) text-(--c1) rounded py-2 px-6 w-full sm:w-auto text-center active:scale-95" 
          to="/collection"
        >
          Collection
        </Link>

      </div>
    </div>
  );
}

export default Navbar;