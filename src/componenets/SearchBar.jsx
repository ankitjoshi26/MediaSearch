import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';

const SearchBar = () => {

  const [input, setInput] = useState('');

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(input));
    setInput('');
  }

  return (
    <div>
      <form 
        onSubmit={submitHandler}
        className="flex flex-col md:flex-row p-3 md:p-10 gap-3 md:gap-5 bg-(--c1)"
      >

        <input 
          required
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
          className="w-full border-2 px-3 md:px-4 py-2 text-base md:text-lg rounded outline-none"
          type="text" 
          placeholder="Search photos and videos..."
        />

        <button
          className="border-2 px-4 py-2 text-base md:text-lg rounded outline-none cursor-pointer active:scale-95"
        >
          Search
        </button>

      </form>
    </div>
  );
}

export default SearchBar;