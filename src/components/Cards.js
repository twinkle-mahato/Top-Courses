import React, { useState } from "react";
import Card from "./Card";



const Cards =(props)=>{

// Object of courses grouped by category (from API)
let courses = props.courses;
let category=props.category;
//likedCourses: Keeps track of IDs of liked courses ,setLikeedCourses: Updates likedCourses
const [likedCourses, setLikeedCourses]=useState([]);

//Creates an empty array to store all courses (used when "All" category is selected)
let allCourses=[];
//returns you a list of all courses received from the api response
function getCourses () {

//If category is "All", Object.values(courses) → gets all category arrays then Loops through each array then Pushes each course into allCourses then Returns the merged allCourses.
  if(category==="All"){
  Object.values(courses).forEach(array =>{
  array.forEach(course => {
    allCourses.push(course);
   })
  })
  
  return allCourses;
}
else{
  // Returns only the array for that specific category
  return courses[category];
}
}


  return(
    <div className="flex flex-wrap justify-center gap-4 mb-4">
    {/* getCourses() returns the correct course list, .map() renders a Card for each course, Passes likedCourses and setLikeedCourses so Card can manage likes. */}
      {
      getCourses().map((course) =>(
        <Card key={course.id} 
        course={course} 
        likedCourses={likedCourses} 
        setLikeedCourses={setLikeedCourses}/>
      ))
    }
     </div>
  )

}

export default Cards;