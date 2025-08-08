import React, { useState } from "react";
import {apiUrl,filterData} from "./data";
import Navbar from "./components/Navbar";
import Filter from "./components/Filter";
import Cards from "./components/Cards";
import Card from "./components/Card";
import Spinner from "./components/Spinner"
import { toast } from "react-toastify";
import {useEffect} from "react";


const App = () => {

const[courses, setCourses] = useState(null);
const[loading, setloading] = useState(true);
// Default: The first category from filterData 0 index which is all card show,setCategory: Updates category when user changes filter.
const[category,setCategory] = useState(filterData[0].title); 

async function fetchData(){
  // Turns on loading before fetch starts (to show spinner)
  setloading(true);
  try{
  let response = await fetch(apiUrl);
  let output = await response.json();
  //output: Stores fetched courses in courses
  setCourses(output.data);

  }
  catch(error){
  toast.error("Something Is wrong");
  }
  // Turns off loading after fetch completes (spinner disappears)
  setloading(false);
}

// Runs fetchData() once when component loads,Empty dependency array ([]) ensures it runs only at start
 useEffect(() => {
  fetchData();
 }, [])

  return(
  
  <div className="flex flex-col min-h-screen bg-bgDark2">
 
   <div>
    <Navbar/>
   </div>

<div>
   <div className="bg-bgDark2">
    <Filter 
    filterData={filterData} //Passes list of categories (filterData)
    category={category} //Passes selected category
    setCategory={setCategory}  //Passes setCategory to allow category changes
    />
   </div>

   <div className="w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">


    {
     // If loading is true → show Spinner, Else → show Cards with courses & category.
      loading ? (<Spinner/>) : (<Cards courses={courses} category={category}/>) 
    }
   </div>
   </div>

  </div>
   
  );
};

export default App;
