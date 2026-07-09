import React from 'react';
import ResultGrid from "../componenets/ResultGrid";
import SearchBar from "../componenets/SearchBar";
import Tabs from "../componenets/Tabs";
import { useSelector } from 'react-redux';

const Home = () => {
  const {query} = useSelector((store) => store.search)


  return (
    <div>

      <SearchBar/>

      {query != '' ? <div><Tabs/> <ResultGrid/></div> : ''}
    </div>
  );
}

export default Home;
