import { Col, Container, Row, Button } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const currentYear = new Date().getFullYear();

const Footer = () => {
    return (
        <Container
            fluid
            as='footer'
            className=' text-secondary py-3 mt-4'
        >
            <Row>
                <Col xs={12} className='d-flex gap-3 mb-3 fs-4'>
                    <FaFacebook />
                    <FaInstagram />
                    <FaTwitter />
                    <FaYoutube />
                </Col>
            </Row>
            <Row>
                <Col xs={12} md={3}>
                    <ul className='list-unstyled'>
                        <li><a href="#" className='text-decoration-none text-secondary'>Audio and Subtitles</a></li>
                        <li><a href="#" className='text-decoration-none text-secondary'>Media Center</a></li>
                        <li><a href="#" className='text-decoration-none text-secondary'>Privacy</a></li>
                        <li><a href="#" className='text-decoration-none text-secondary'>Contact us</a></li>
                    </ul>
                </Col>
                <Col xs={12} md={3}>
                    <ul className='list-unstyled'>
                        <li><a href="#" className='text-decoration-none text-secondary'>Audio Description</a></li>
                        <li><a href="#" className='text-decoration-none text-secondary'>Investor Relations</a></li>
                        <li><a href="#" className='text-decoration-none text-secondary'>Legal Noticies</a></li>
                    </ul>
                </Col>
                <Col xs={12} md={3}>
                    <ul className='list-unstyled'>
                        <li><a href="#" className='text-decoration-none text-secondary'>Help Center</a></li>
                        <li><a href="#" className='text-decoration-none text-secondary'>Jobs</a></li>
                        <li><a href="#" className='text-decoration-none text-secondary'>Cookie Preferences</a></li>
                    </ul>
                </Col>
                <Col xs={12} md={3}>
                    <ul className='list-unstyled'>
                        <li><a href="#" className='text-decoration-none text-secondary'>Gift Cards</a></li>
                        <li><a href="#" className='text-decoration-none text-secondary'>Terms of Use</a></li>
                        <li><a href="#" className='text-decoration-none text-secondary'>Corporate Information</a></li>
                    </ul>
                </Col>
            </Row>
            <Row>
                <Col xs={12}>
                <Button 
                variant='outline-secondary'
                size='sm'
                className='rounded-0 mb-3'
                >Service Code</Button>
                </Col>
            </Row>
            <Row>
                <Col xs={12}>
                <p>© 1997-{currentYear} Netflix, Inc.</p>
                </Col>
            </Row>
        </Container>
    );
};

export default Footer;