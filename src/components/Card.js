import React from "react";
import {FcLike, FcLikePlaceholder} from "react-icons/fc";
import { toast } from "react-toastify";

const Card = (props) => {

  let course = props.course;  //course: A single course object (contains title, description, image, id)
  let likedCourses = props.likedCourses; // Array of course IDs the user has liked
  let setLikeedCourses=props.setLikeedCourses; //Function to update likedCourses in parent (Cards)


// Handles when the user clicks the like button
  function clickHandler(){
  // Checks if this course’s id is already in likedCourses
    if(likedCourses.includes(course.id)){
  // Remove the course ID from likedCourses,Show warning toast "Like removed"
      setLikeedCourses((prev) => prev.filter( (cid) => (cid!= course.id)));
      toast.warning("Like removed");
    }
    else{
  // If likedCourses is empty → set array to [course.id], Else → append course.id to existing array.Show success toast "Liked Successfully
           if(likedCourses.length===0){
            setLikeedCourses([course.id]);
           }
           else{
                   //non-empty h phle se
                   setLikeedCourses( (prev) => [...prev,course.id]);
           }
           toast.success("Liked Sucessfully");
    }
  }

  return(
    <div className="w-[300px] bg-bgDark bg-opacity-80 rounded-md overflow-hidden">

      <div className="relative">
        <img src={course.image.url}/>
      

       <div className="w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-11px] grid place-items-center">
          <button onClick={clickHandler}>
 {/* Shows filled heart (FcLike) if liked, Shows empty heart (FcLikePlaceholder) if not liked. */}
           {
           likedCourses.includes(course.id) ?  ( <FcLike fontSize="1.75rem"/>) : ( <FcLikePlaceholder fontSize="1.75rem"/>)
           }
          </button>
        </div>
        </div>

     <div className="p-4">
      <p className="text-white font-semibold text-lg leading-6">{course.title}</p>
      <p className="mt-2 text-white">
    {/* Description: If longer than 100 characters → show first 100 + "...", Else → show full description */}
        {
        course.description.length>100 ? (course.description.substr(0,100)) + "..." : (course.description)
        }
        </p>
    </div>

    </div>
  )
}
 export default Card;