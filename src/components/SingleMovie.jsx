import { Component } from "react";
import { Image, Modal, Row, Col } from "react-bootstrap";
import Comments from "./Comments";

class SingleMovie extends Component {
    state = {
        show: false
    }

    handleShow = () => {
        this.setState({ show: true });
    }

    handleClose = () => {
        this.setState({ show: false });
    }

    render() {
        return (
            <>
                <Image
                    src={this.props.movie.Poster}
                    alt={this.props.movie.Title}
                    fluid
                    className="movie"
                    onClick={this.handleShow}
                />

                <Modal
                    show={this.state.show}
                    onHide={this.handleClose}
                    centered
                    data-bs-theme="dark"
                >
                    <Modal.Header closeButton>
                        <Modal.Title>
                            {this.props.movie.Title}
                        </Modal.Title>
                    </Modal.Header>

                    <Modal.Body>
                        <Row className="align-items-center">
                            <Col xs={5}>
                                <Image
                                    src={this.props.movie.Poster}
                                    alt={this.props.movie.Title}
                                    fluid
                                    className="rounded"
                                />
                            </Col>

                            <Col xs={7}>
                                <p>Titolo:{this.props.movie.Title}</p>
                                <p>Anno: {this.props.movie.Year}</p>
                                <p>Formato: {this.props.movie.Type}</p>

                            </Col>
                        </Row>
                    </Modal.Body>

                    <Modal.Footer>
                        <Comments imdbID={this.props.movie.imdbID} />
                    </Modal.Footer>
                </Modal>
            </>
        )
    }
}

export default SingleMovie;