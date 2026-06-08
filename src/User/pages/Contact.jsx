import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { LiaQuestionCircle } from "react-icons/lia";
import { PiQuestionMarkThin } from "react-icons/pi";
import { IoIosContact } from "react-icons/io";
import { CallOutlined, EmailOutlined, PlaceOutlined, ScheduleOutlined } from '@mui/icons-material';

function Contact() {
    const id = React.useId();
    return (
        <div style={{ backgroundColor: '#0b0c0f' }}>
            <Header />
            <section className='contact-img'>
                <div className='mx-5 py-5 px-5' style={{ textAlign: 'start' }}>
                    <p className='mb-3 px-1 mt-5 mx-4' style={{ color: '#d4af37', fontSize: '10px', border: '2px solid #d4af37', borderRadius: '20px', width: '82px' }}>GET IN TOUCH</p>
                    <h2 className='mb-3 mx-4'>We'd Love To<br />Hear From You</h2>
                    <p className='mb-5 mx-4' style={{ fontStyle: 'italic' }}>We'd love to answer your questions and help bring your vision to life.</p>
                </div>
            </section>
            <Container className='py-4'>
                <Row>
                    <Col xs={6}>
                        {/* <h6 className='text-center pt-4' style={{ color: '#d4af37' }}>Our Packages</h6> */}
                        <h3 className='text-center'><LiaQuestionCircle style={{ color: '#d4af37', fontSize: '30px' }} /> Frequently Asked Questions</h3>
                        <p className='text-center mb-4'>Find quick answers to common questions.</p>
                        <div>
                            <Accordion defaultExpanded sx={{ backgroundColor: 'transparent' }}>
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon sx={{ color: '#d4af37' }} />}
                                    aria-controls={`${id}-panel1-content`}
                                    id={`${id}-panel1-header`}
                                >
                                    <Typography component="span" color='#d4af37'><PiQuestionMarkThin style={{ color: '#d4af37', fontSize: '30px' }} /> When is the best time to schedule a Newborn Photo Session?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography color='#ffffef'>
                                        Newborn portraits are best captured within the first 5–15 days after birth, when babies sleep deeply and naturally curl into adorable poses. If your baby is older than 20 days, don't worry—we can still create beautiful and memorable portraits tailored to your little one.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            <Accordion sx={{ backgroundColor: 'transparent', color: '#ffffef' }}>
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon sx={{ color: '#d4af37' }} />}
                                    aria-controls={`${id}-panel2-content`}
                                    id={`${id}-panel2-header`}
                                >
                                    <Typography component="span" color='#d4af37'><PiQuestionMarkThin style={{ color: '#d4af37', fontSize: '30px' }} /> What if my child doesn't cooperate during the shoot?</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography>
                                        To ensure the comfort and safety of your baby, the session will be rescheduled if the baby is unwell, unable to participate comfortably, or if adverse weather conditions affect the shoot.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                        </div>
                    </Col>
                    <Col xs={6}>
                        <h3 className='text-center'><IoIosContact style={{ color: '#d4af37', fontSize: '30px' }} /> Contact Information</h3>
                        <p className='text-center mb-4'>We're here to capture moments.</p>
                        <div className='d-flex justify-content-center'>
                            <div>
                                <p className='text-start' style={{ fontSize: '15px', fontWeight: 'lighter' }}><CallOutlined style={{ color: '#d4af37' }}/> +91 9763804981</p>
                                <p className='text-start' style={{ fontSize: '15px', fontWeight: 'lighter' }}><EmailOutlined style={{ color: '#d4af37' }}/> studiorelams@gmail.com</p>
                                <p className='text-start' style={{ fontSize: '15px', fontWeight: 'lighter' }}><ScheduleOutlined style={{ color: '#d4af37' }}/> Mon – Sat: 9:00 AM – 6:00 PM <br/> Sunday: By Appointment Only</p>
                                <p className='text-start' style={{ fontSize: '15px', fontWeight: 'lighter' }}><PlaceOutlined style={{ color: '#d4af37' }}/> 2nd Floor, Dream Plaza,<br /> M.G. Road, Kochi, Kerala 682016</p>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Footer />
        </div>
    )
}

export default Contact