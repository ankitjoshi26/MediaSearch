import React from 'react';
import { Link } from 'react-router-dom';


const Navbar = () => {
  return (
    <div className='flex justify-between items-center  py-6 px-10 bg-(--c2) '>
        <Link className = 'text-medium text-2xl' to = '/'>MediaSearch</Link> 
        <div className="flex gap-4 items-center">
          <Link className = 'text-base font-medium text-xll bg-(--c4) text-(--c1) rounded py-2 px-4 active:scale-95' to="/">Search</Link>
          <Link className = 'text-base font-medium text-xll bg-(--c4) text-(--c1) rounded py-2 px-6 active:scale-95' to="/collection">Collection</Link>
        </div>
      </div>
  );
}

export default Navbar;
