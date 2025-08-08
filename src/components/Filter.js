import React from "react"

// Declares Filter as a functional component, Accepts props (data passed from App)
const Filter = (props) => {

  let filterData = props.filterData; //Array of category objects (comes from App)
  let category = props.category;  //The currently selected category
  let setCategory = props.setCategory; // setCategory: Function to update selected category

  // Updates the selected category when a button is clicked
  function filterHandler(title){
    setCategory(title); //Calls setCategory with the category’s title
  }


  return(
    <div className="w-11/12 flex flex-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center">
      {
    filterData.map((data) => {
         return <button className={`text-lg px-2 py-1 rounded-md font-medium text-white bg-black hover:bg-opacity-50 border-2 transition-all duration-300
          ${category === data.title ? "bg-opacity-50 border-white" : "bg-opacity-40 border-transparent"} 
          `} 
  
            key={data.id}  
            onClick={ () => filterHandler(data.title)}>   
              {data.title}</button> 


        })
      }
    </div>
  )

}

export default Filter