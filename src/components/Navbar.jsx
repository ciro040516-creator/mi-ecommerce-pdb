import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Image from 'react-bootstrap/Image';
import CartWidget from './CartWidget'
import logoDB from '../assets/logoDB.png'

function Header() {
  return (
    <Navbar expand="lg" className="navbar">
      <Container>
        <Navbar.Brand href="#home">
          <Image 
          src={logoDB}
          width={50}
          height={50}
          alt='logoDB'
           roundedCircle />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Inicio</Nav.Link>
            <NavDropdown title="Servicios" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Landing Page</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">Sitio Web Básico</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Sitio Corporativo</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.4">Prototipos/Apps</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.5">Diseño Gráfico</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#contact">Contacto</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
      <CartWidget className="p-1 rounded bg-white fs-6 m-2 p-2 cart"/>
    </Navbar>
  );
}

export default Header;