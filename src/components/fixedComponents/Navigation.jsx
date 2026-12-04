import { Container, Navbar, Nav, Form } from "react-bootstrap";
import { FaBell, FaUser } from "react-icons/fa";

function Navigation(props) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const query = formData.get("search").trim();

    console.log("Ricerca:", query);

    props.onSearch(query);
  }
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container fluid>
        <Navbar.Brand href="#home" className="text-danger fw-bold fs-3" onClick={(e) => {
          e.preventDefault();
          window.location.href = "index.html";
        }}>NETFLIX</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#shows">Tv Shows</Nav.Link>
          <Nav.Link href="#movies">Movies</Nav.Link>
          <Nav.Link href="#recentlyAddes">Recently Added</Nav.Link>
          <Nav.Link href="#myList">My List</Nav.Link>
        </Nav>
        <div className="d-flex justify-content-end align-items-center gap-3">
          <Form onSubmit={handleSubmit}>
            <Form.Control
              type="search"
              name="search"
              placeholder="Cerca e premi invio"
              size="sm"
              className="bg-dark text-white "
              aria-label="Cerca"
            />
          </Form>
          <span>KIDS</span>
          <FaBell />
          <FaUser />

        </div>
      </Container>
    </Navbar>
  );
}

export default Navigation;