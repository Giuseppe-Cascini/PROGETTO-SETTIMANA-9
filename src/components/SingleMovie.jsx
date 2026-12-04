import { Image } from "react-bootstrap";
const SingleMovie = (props) => {
    return (
        <Image
        src={props.movie.Poster}
        alt={props.movie.Title}
        fluid
        className="movie"
        />
    )
}
export default SingleMovie;