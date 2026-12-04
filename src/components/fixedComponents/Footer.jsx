import { Col, Container, Row } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const currentYear = new Date().getFullYear();

const Footer = () => {
    return (
        <Container
            fluid
            as='footer'
            className='bg-dark text-light py-3 mt-4'
        >
            <Row>
                <Col xs={12} className='d-flex gap-3'>
                    <FaFacebook />
                    <FaInstagram />
                    <FaTwitter />
                    <FaYoutube />
                </Col>
            </Row>
            <Row>
                <Col xs={12} md={3}>
                    <ul className='list-unstyled'>
                        <li><a href="#" className='text-decoration-none text-white'>Audio and Subtitles</a></li>
                        <li><a href="#" className='text-decoration-none text-white'>Media Center</a></li>
                        <li><a href="#" className='text-decoration-none text-white'>Privacy</a></li>
                        <li><a href="#" className='text-decoration-none text-white'>Contact us</a></li>
                    </ul>
                </Col>
                <Col xs={12} md={3}>
                    <ul className='list-unstyled'>
                        <li><a href="#" className='text-decoration-none text-white'>Audio Description</a></li>
                        <li><a href="#" className='text-decoration-none text-white'>Investor Relations</a></li>
                        <li><a href="#" className='text-decoration-none text-white'>Legal Noticies</a></li>
                    </ul>
                </Col>
                <Col xs={12} md={3}>
                    <ul className='list-unstyled'>
                        <li><a href="#" className='text-decoration-none text-white'>Help Center</a></li>
                        <li><a href="#" className='text-decoration-none text-white'>Jobs</a></li>
                        <li><a href="#" className='text-decoration-none text-white'>Cookie Preferences</a></li>
                    </ul>
                </Col>
                <Col xs={12} md={3}>
                    <ul className='list-unstyled'>
                        <li><a href="#" className='text-decoration-none text-white'>Gift Cards</a></li>
                        <li><a href="#" className='text-decoration-none text-white'>Terms of Use</a></li>
                        <li><a href="#" className='text-decoration-none text-white'>Corporate Information</a></li>
                    </ul>
                </Col>
            </Row>
            <Row>
                <Col xs={12}>
                <button>Service Code</button>
                </Col>
            </Row>
            <Row>
                <p>© 1997-{currentYear} Netflix, Inc.</p>
            </Row>
        </Container>
    );
};

export default Footer;