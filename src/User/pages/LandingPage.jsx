import React from 'react'
import Button from '@mui/material/Button';
import { IoHeartOutline } from "react-icons/io5";
import { FaAward } from "react-icons/fa";
import { CiClock2 } from "react-icons/ci";
import { BsCamera } from "react-icons/bs";
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { GiSpotedFlower } from "react-icons/gi";
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { Divider } from '@mui/material';
import { LiaCircleSolid } from "react-icons/lia"
import { FaDiamond } from 'react-icons/fa6';
import { Element } from 'react-scroll';

function LandingPage() {
  return (
    <div>
      <Header/>
      <section className='home-img px-5 d-flex align-items-center'>
        <div className='py-5'>
          <p className='mb-4' style={{ color: '#d4af37', fontSize: '10px', border: '2px solid #d4af37', borderRadius: '20px', width: '130px' }}>CAPTURING PURE LOVE</p>
          <h1 className='mb-4'>Preserving Tiny Moments,<br />Cherishing <span style={{ color: '#d4af37', fontFamily: '"Playfair Display", serif', fontWeight: 'bold', fontStyle: 'italic' }}>Forever</span></h1>
          <p className='mb-5'>Photograph the beauty, innocence and love of your little one's first day</p>
          <div className='d-flex flex-column flex-md-row gap-3 mb-5'>
            <Link to={'/b'}>
              <Button variant='contained' sx={{ backgroundColor: '#d4af37' }}>Book Session</Button>
            </Link>
            <Link to={'/g'}>
              <Button variant='contained' sx={{ backgroundColor: '#111316', border: '1px solid #4b4226' }}>View Gallery {/*<span style={{color:'#d4af37', fontSize:'18px'}}> ❱</span>*/}</Button>
            </Link>
          </div>
          <div className='d-flex flex-wrap justify-content-evenly gap-3' style={{ fontSize: '10px' }}><div className='d-flex align-items-center'><BsCamera size={30} style={{ color: '#d4af37' }} /> <span className='mt-1 mx-2'>Award <br />winning</span></div><div className='d-flex align-items-center'><CiClock2 size={30} style={{ color: '#d4af37' }} /> <span className='mt-1 mx-2'>10+<br />experience</span></div><div className='d-flex align-items-center'><IoHeartOutline size={30} style={{ color: '#d4af37' }} /> <span className='mt-1 mx-2'>500+ <br />families</span></div> <div className='d-flex align-items-center'><FaAward size={30} style={{ color: '#d4af37' }} /> <span className='mt-1 mx-2'>Award <br />winning</span></div></div>
        </div>
        <div className='d-none d-md-flex align-items-center' style={{ margin: '420px 250px 100px' }}>
          <div className='d-flex justify-content-end '><AvatarGroup spacing="small">
            <Avatar alt="Remy Sharp" src="/public/banner.png" />
            <Avatar alt="Travis Howard" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgKjovFWJrok2u_pgMjvu1p-PQmdekhT2M_w&s" />
            <Avatar alt="Cindy Baker" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG94CjbRPlnH6L500wqc1eQWj3LYDStYsi8w&s" />
            <Avatar alt="Cindy Baker" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSoQFvYAr4KD4S-iecBnmLmPf7zuyFyHkd8w&s" />
          </AvatarGroup> <p className='mt-2 mx-4' style={{ fontSize: '15px' }}>Trusted by <span style={{ color: '#d4af37' }}>500+</span> parents</p></div>
        </div>
      </section>
      <section style={{ backgroundColor: '#1a1c20' }}>
        <Container>
          <Row >
            <Col xs={12} lg={6} className='d-flex gap-2'>
              <Col sm={8}>
                <img className='img-fluid w-100 p-1 my-4' style={{ height: '285px', border: '2px solid #d4af37', borderRadius: '20px' }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwUGNAgA9BWgnrYLO9VmkECHm0itZhsGqtTQ&s" alt="" />
              </Col>
              <Col className='px-2 py-4 d-none d-md-block' sm={4}>
                <img className='img-fluid w-90 mb-3' style={{ height: '133px' }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsHWez3V2Win95mUPlEvf058krES2dH13xNQ&s" alt="" />
                <img className='img-fluid w-90' style={{ height: '135px' }} src="https://hellophotographyaustin.com/wp-content/uploads/2024/06/baby-photographer-cedar-park-texas-2-1024x751.jpg" alt="" />

              </Col>
            </Col>
             <Col xs={12} lg={6} className="mt-4 mt-lg-0 px-3 px-lg-4">
            <div>
              <p className='my-4 px-1' style={{ color: '#d4af37', fontSize: '15px', border: '2px solid #d4af37', borderRadius: '20px', width: '81px' }}>About Us</p>
              <h1 className='mb-1'>We Capture Moments,<br />You've <span style={{ color: '#d4af37', fontFamily: '"Playfair Display", serif', fontWeight: 'bold', fontStyle: 'italic' }}>Timeless Memories</span></h1>
              <p>we capture the precious first moments of your little one with love and care. Our photography sessions are designed to create timeless memories, highlighting the innocence, joy, and charm of your baby. Every smile, yawn, and tiny gesture is beautifully preserved, so you can cherish these special moments forever.</p>
            </div>
              <div>
                <div className='d-flex align-items-center'><GiSpotedFlower size={30} style={{ color: '#d4af37' }} /> <span className='mt-1 mx-2' style={{ fontSize: '13px' }}>Baby-Safe Practices<br />Your baby's safety and comfort are our 1st priority</span></div>
                {/* <div className='d-flex align-items-center'><GiSpotedFlower size={30} style={{ color: '#d4af37' }}/> <span className='mt-1 mx-2' style={{fontSize:'13px'}}>Baby-Safe Practices<br />Your baby's safety and comfort are our 1st priority</span></div> */}
                <div className='d-flex align-items-center pb-4'><GiSpotedFlower size={30} style={{ color: '#d4af37' }} /> <span className='mt-1 mx-2' style={{ fontSize: '13px' }}>Beautiful Props & Sets<br />A wide range of props and background</span></div>

              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <Element name='package'>
        <section style={{ backgroundColor: '#111316' }}>
        <h6 className='text-center pt-4' style={{ color: '#d4af37' }}>Our Packages</h6>
        <h2 className='text-center'>Simple, Transparent Pricing</h2>
        <p className='text-center'>Choose the perfect package of your family.</p>
        <div className='d-flex flex-column flex-md-row flex-wrap justify-content-center gap-4 px-3 px-md-5 pb-5 pt-3'>
          <Card className='text-center py-5' style={{ width: '18rem', backgroundColor: '#1a1c20', borderRadius: '12px' }}>
            <Card.Body>
              <Card.Title style={{ color: '#ffff' }}>Mini Session</Card.Title>
              <Card.Subtitle className="mb-2" style={{ color: '#d4af37' }}>$199</Card.Subtitle>
               <Divider variant="middle" color='#ffff'/>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
                <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> 30 Minute session
              </Card.Text>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
                <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> 2 Outfits change
              </Card.Text>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
               <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> 10 Edited photos 
              </Card.Text>
            </Card.Body>
          </Card>
          <Card className='text-center' style={{ width: '18rem', backgroundColor: 'transparent', border: '1px solid #d4af37' }}>
            <Card.Body>
              <div className='d-flex align-item-center justify-content-end gap-3 mx-1'>
                <p><FaDiamond style={{ color: '#d4af37', fontSize:'10px' }}/> <FaDiamond style={{ color: '#d4af37', fontSize:'12px' }}/> <FaDiamond style={{ color: '#d4af37', fontSize:'10px' }}/></p> 
                <p className='px-1 pt-1' style={{ backgroundColor: '#d4af37', color:'#1a1c20', fontSize: '10px', border: '2px solid #d4af37', borderRadius: '20px', width: '81px' }}>most populor</p>
              </div>
              <Card.Title style={{ color: '#d4af37' }}>Permium Session</Card.Title>
              <Card.Subtitle className="mb-2" style={{ color: '#d4af37' }}>$399</Card.Subtitle>
               <Divider variant="middle" color='#ffff'/>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
                <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> 2 Hour session
              </Card.Text>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
                <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> 3 Outfits change
              </Card.Text>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
               <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> 25 Edited photos 
              </Card.Text>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
               <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> Family photos included 
              </Card.Text>
            </Card.Body>
          </Card>
           <Card className='text-center py-5' style={{ width: '18rem', backgroundColor: '#1a1c20', borderRadius: '12px' }}>
            <Card.Body>
              <Card.Title style={{ color: '#ffff' }}>Deluxe Session</Card.Title>
              <Card.Subtitle className="mb-2" style={{ color: '#d4af37' }}>$599</Card.Subtitle>
               <Divider variant="middle" color='#ffff'/>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
                <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> 3 Hour session
              </Card.Text>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
                <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> Unlimited Outfits 
              </Card.Text>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
               <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> 40 Edited photos 
              </Card.Text>
              <Card.Text style={{ color: '#ffff', fontSize: '13px' }}>
               <LiaCircleSolid className='mx-1' style={{ fontSize:'10px', fontWeight:'lighter', color:'#d4af37' }}/> Permium album 
              </Card.Text>
            </Card.Body>
          </Card>
        </div>
      </section>
      </Element>
      <Footer/>
    </div>
  )
}

export default LandingPage