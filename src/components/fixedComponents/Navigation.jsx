import { Container, Navbar, Nav} from "react-bootstrap";
import { FaBell, FaUser } from "react-icons/fa";

function Navigation() {
    return (
        <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home" className="text-danger">NETFLIX</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#shows">Tv Shows</Nav.Link>
            <Nav.Link href="#movies">Movies</Nav.Link>
            <Nav.Link href="#receentlyAddes">Recently Added</Nav.Link>
            <Nav.Link href="#myList">My List</Nav.Link>
          </Nav>
            <div className="d-flex justify-content-end align-items-center gap-3">
            <span>KIDS</span>
            <FaBell />
            <FaUser /> 

            </div>
        </Container>
      </Navbar>
    );
}

export default Navigation;