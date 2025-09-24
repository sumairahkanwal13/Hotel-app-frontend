import { useState } from "react";
import useFetch from "../useFetch";

const Hotel = () => {
    const [ successMessage, setSuccessMessage ] = useState("");
 const { data, error, loading } = useFetch("http://localhost:3000/hotels");
 if(loading) return <p>Loading.....</p>
 if(error) return <p>Error occured while fetching data.</p>
 
 const handleDelete = async(hotelId) => {
    try{
     const response = await fetch(`http://localhost:3000/hotels/${hotelId}`,
        { method: "DELETE"},
     );

     if(!response.ok){
       throw ("Failed to delete hotel.")
     }

     const data = await response.json()
     if(data){
      setSuccessMessage("Hotel deleted successfully.")
      window.location.reload();
     }
    }catch(error){
        console.log(error)
    }
 }
 return(
    <div>
        <h2>All Hotels</h2>
        <ul>
            {data?.map((hotel) => (
                <li key={hotel._id}>{hotel.name} {" "} <button onClick={() => handleDelete(hotel._id)}>Delete</button></li>
            ))}
        </ul>
        <p>{successMessage}</p>
    </div>
 )
}

export default Hotel;