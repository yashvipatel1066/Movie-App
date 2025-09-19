import { useLoaderData } from "react-router-dom"
import { Card } from "../component/UI/Card";

export const Movies = () => {

    const moviesData = useLoaderData();
    console.log(moviesData);

    return(
        <>
        <ul className="grid grid-cols-4 container " style={{margin : "64px"}}>
        {moviesData.Search.map((curMovie) => {
            return<Card key = {curMovie.imdbID} curMovie = {curMovie} />;
        })}
        </ul>
        </>
    )
}