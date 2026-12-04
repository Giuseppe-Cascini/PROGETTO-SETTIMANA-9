import { Component } from "react";
import { Container, Row, Col, Spinner, Alert} from "react-bootstrap"
import SingleMovie from "./SingleMovie";
import { OMDB_URL, OMDB_API_KEY } from "../config";



class MovieGallery extends Component {
    state = {
        movies: [],
        isLoading: true,
        fetchError: null
    }
    fetchMovies = async () => {
        try {
            const response = await fetch(
                `${OMDB_URL}?apikey=${OMDB_API_KEY}&s=${this.props.saga}`
            )
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            if (data.Response === "False") {
                throw new Error(data.Error);
            }

            this.setState({
                movies: data.Search.slice(0, 6)
            });

        } catch (err) {
            this.setState({
                fetchError: err.message
            });

        } finally {
            this.setState({
                isLoading: false
            });
        }
    }
    componentDidMount() {
        this.fetchMovies();
    }
    render() {
        return (
            <Container fluid className="text-white mb-4">
                <h2>{this.props.saga}</h2>
                {this.state.isLoading && (
                    <Spinner animation="border" variant="light" />
                )}

                {this.state.fetchError && (
                    <Alert variant="danger">
                        {this.state.fetchError}
                    </Alert>
                )}
                <Row className="g-2">
                    {this.state.movies.map((m) => (
                        <Col xs={6} sm={3} lg={2} key={m.imdbID}>
                            <SingleMovie movie={m} />
                        </Col>
                    ))}
                </Row>
            </Container>
        )
    }
}
export default MovieGallery;