import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FaInstagram } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { SiGmail } from "react-icons/si";
import { FaPhone } from "react-icons/fa";
import { RiHomeOfficeFill } from "react-icons/ri";
import Divider from '@mui/material/Divider';

function Footer() {
  return (
    <div style={{ backgroundColor: '#1a1c20' }}>
      <Container fluid>
        <Row className='py-2'>
          <Col xs={4} className='text-center'>
            <div className="d-flex justify-content-center align-items-center mb-3">
              <img style={{ height: '50px' }} src="https://png.pngtree.com/png-vector/20221121/ourmid/pngtree-golden-photography-camera-logo-png-image_6474113.png" alt="" />
              <div className="d-inline-block text-center">
                <h3
                  style={{
                    fontFamily: '"Passions Conflict", cursive',
                    fontWeight: 400,
                    fontSize: "30px",
                    margin: 0,
                  }}
                >
                  Studio Realms
                </h3>
                <p style={{ fontSize: "12px", margin: 0 }}>Photography</p>
              </div>
            </div>            <p style={{ fontSize: '15px' }}>Preserving the innocence<br /> and wonder of childhood<br /> through photography</p>
            <p style={{ fontSize: '23px' }}><FaInstagram className='mx-2' /> <FaWhatsapp /> <FaFacebookF className='mx-2' /> <FaXTwitter /></p>
          </Col>
          <Col xs={4} className='text-center py-4'>
            <h6 style={{ color: '#d4af37' }}>Check Link</h6>
            <Link to={'/'} style={{ textDecoration: 'none', color: '#ffffef' }}><p style={{ fontSize: '15px', fontWeight: 'lighter' }}>Home</p></Link>
            <Link to={'/bl'} style={{ textDecoration: 'none', color: '#ffffef' }}><p style={{ fontSize: '15px', fontWeight: 'lighter' }}>Blog</p></Link>
            <Link to={'/g'} style={{ textDecoration: 'none', color: '#ffffef' }}><p style={{ fontSize: '15px', fontWeight: 'lighter' }}>Gallery</p></Link>
            <Link to={'/b'} style={{ textDecoration: 'none', color: '#ffffef' }}><p style={{ fontSize: '15px', fontWeight: 'lighter' }}>Booking</p></Link>
          </Col>
          <Col xs={4} className='text-center py-4'>
            <h6 style={{ color: '#d4af37' }}>Contact</h6>
            <p style={{ fontSize: '15px', fontWeight: 'lighter' }}><SiGmail className='mx-1' /> studiorelams@gmail.com</p>
            <p style={{ fontSize: '15px', fontWeight: 'lighter' }}><FaPhone className='mx-1' /> +91 9763804981</p>
            <p style={{ fontSize: '15px', fontWeight: 'lighter' }}><RiHomeOfficeFill className='mx-1' /> 2nd Floor, Dream Plaza,<br /> M.G. Road, Kochi, Kerala 682016</p>
          </Col>
          <Col xs={12}>
            <Divider variant="middle" style={{ borderColor: 'white' }}></Divider>
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-2">
              <p style={{ fontSize: '11px', fontWeight: 'lighter' }}>© 2026 Studio Realms. All Rights Reserved.</p> <p style={{ fontSize: '11px', fontWeight: 'lighter' }}>Privacy Policy<span className='mx-2' style={{ fontSize: '11px', fontWeight: 'lighter' }}>Terms & Conditions</span></p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Footer