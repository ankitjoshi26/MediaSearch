import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import CollectionPage from "./Pages/CollectionPage";
import Navbar from "./componenets/Navbar";
import { ToastContainer} from "react-toastify";


const App = () => {
  return (
    <div className='min-h-full w-full bg-gray-950 text-white'>

      <Navbar/>

      <Routes>
        <Route path = '/' element = {<Home/>}/>
        <Route path = '/collection' element = {<CollectionPage/>}/>
      </Routes>


      <ToastContainer/>
      
    </div>
  );
}

export default App;


// 2 hour 51 minutes