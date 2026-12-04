import { Col, Container, Form, Row } from "react-bootstrap";
import { BsGrid3X3GapFill, BsGridFill } from "react-icons/bs";



const Genres = () => {
    return (
        <Container fluid className="text-white mb-3">
            <Row>
                <Col className="d-flex align-items-center gap-3">
                <h2 className="mb-0">TV Shows</h2>

                <Form>
                    <Form.Select
                    size="sm"
                    className="bg-dark text-white rounded-0"
                    data-bs-theme="dark"
                    aria-label="Genres">
                        <option>Genres</option>
                        <option>Action</option>
                        <option>Comedy</option>
                        <option>Fantasy</option>
                        <option>Thriller</option>
                        <option>Horror</option>
                    </Form.Select>
                </Form>
                </Col>
                <Col xs="auto" className="d-flex align-items-center gap-3 fs-5">
                    <BsGridFill/>
                    <BsGrid3X3GapFill/>
                </Col>
            </Row>
        </Container>
    )
}
export default Genres;