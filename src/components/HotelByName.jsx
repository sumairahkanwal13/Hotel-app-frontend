import useFetch from "../useFetch";

const HotelName = ({name}) => {
  const { data, error, loading } = useFetch(`http://localhost:3000/hotels/name/${name}`)
  if(loading) return <p>Loading.....</p>
  if(error) return <p>Error occured while fetching data.</p>

  return data? (
    <div>
        <h2>{data.name}</h2>
        <p><strong>Location: </strong>{data.location}</p>
        <p><strong>Rating: </strong>{data.rating}</p>
        <p><strong>Price Range: </strong>{data.priceRange}</p>
    </div>
  ): null
}

export default HotelName