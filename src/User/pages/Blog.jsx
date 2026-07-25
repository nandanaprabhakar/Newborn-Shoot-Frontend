import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

function Blog() {
  return (
    <div style={{backgroundColor:'#0b0c0f'}}>
        <Header/>
        <Container className='py-1'>
           <Link to={'/blg'} style={{textDecoration:'none', color:'#ffffef'}}>
            <Row  className='px-3 py-1 mb-4' style={{border: '1px solid #d4af37', borderRadius:'6px'}}>
        <Col xs={12} md={8} className="d-flex align-items-center justify-content-center">
          <div>
            <p>Behind the scene</p>
            <h3>Newborn Composites - The Secret Revealed</h3>
            <p>The secrets behind composites in a newborn photoshoot.</p>
          </div>
        </Col>
        <Col xs={12} md={4} >
         <img className="img-fluid" src="https://firstchildphotography.com/wp-content/uploads/2025/11/IMG_4744-1024x731.jpg"  style={{ width: "100%", height: "300px", objectFit: "cover" }} alt="" />
        </Col>
      </Row>
      </Link>
      <Link to={'/fblg'} style={{textDecoration:'none', color:'#ffffef'}}>
      <Row  className='px-3 py-1 mb-4' style={{border: '1px solid #d4af37', borderRadius:'6px'}}>
        <Col xs={12} md={4}>
         <img className="img-fluid" src="https://whitneyobrien.com/wp-content/uploads/2024/07/16-7621-post/WhichTypeOfNewbornPhotoSessionIsBest05-1024x683.jpg"  style={{ width: "100%", height: "300px", objectFit: "cover" }} alt="" />
        </Col>
        <Col xs={12} md={8} className="d-flex align-items-center justify-content-center">
          <div>
            <p>Family Moments</p>
            <h3>Creating Timeless - Family Memories</h3>
            <p>Capturing genuine smiles and meaningful family connections.</p>
          </div>
        </Col>
      </Row>
      </Link>
      <Link to={'/mblg'} style={{textDecoration:'none', color:'#ffffef'}}>
      <Row  className='px-3 py-1 mb-4' style={{border: '1px solid #d4af37', borderRadius:'6px'}}>
        <Col xs={12} md={8} className="d-flex align-items-center justify-content-center">
          <div>
            <p>Motherhood Journey</p>
            <h3>Capturing the - Beauty of Motherhood</h3>
            <p>Celebrating the beauty and joy of motherhood.</p>
          </div>
        </Col>
        <Col xs={12} md={4}>
         <img className="img-fluid" src="https://laragreenwoodphotography.com/wp-content/uploads/2026/01/mom-cradling-baby-bump-in-tall-grass-field-1024x751.jpg"  style={{ width: "100%", height: "300px", objectFit: "cover" }} alt="" />
        </Col>
      </Row>
      </Link>
        </Container>
        <Footer/>
    </div>
  )
}

export default Blog