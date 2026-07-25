import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { Button, Container, TextField } from '@mui/material';
import { Col, Row } from 'react-bootstrap';
import Footer from '../components/Footer';
import Header from '../components/Header';

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#111316',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: 'inherit',
    boxShadow: '0px 3px 10px rgba(0,0,0,0.5)'
}));

function Booking() {
    return (
        <div>
            <Header/>
            <section className='p-5 d-flex justify-content-between' style={{ backgroundColor: '#0b0c0f' }}>
                <Container sx={{ backgroundColor: 'transparent' }}>
                    <Box sx={{ width: '100%' }}>
                        <Stack spacing={2}>
                            <Item><Row>
                                <Col xs={12} md={8} className='pt-3'>
                                    <div className='mx-5 my-5' style={{ textAlign: 'start' }}>
                                        <p className='mb-3 px-1' style={{ color: '#d4af37', fontSize: '10px', border: '2px solid #d4af37', borderRadius: '20px', width: '115px' }}>RESERVE YOUR SPOT</p>
                                        <h2 className='mb-3'>Let's Create Beautiful<br />Memories Together</h2>
                                        <p className='mb-5' style={{ fontStyle: 'italic' }}>Take a moment to fill in the details,to create it truly special.</p>
                                        <div className='d-flex flex-column flex-md-row gap-3 mb-3'>
                                            <TextField required id="outlined-required" label="Your Name" sx={{ width: { xs: "100%", md: "245px" }, '& .MuiInputBase-input': { color: '#fff', }, '& .MuiInputLabel-root': { color: '#a7a7b3', }, '& .MuiInputLabel-root.Mui-focused': { color: '#fff', }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#25272b', }, '&:hover fieldset': { borderColor: '#25272b', }, '&.Mui-focused fieldset': { borderColor: '#25272b', }, }, }} />
                                            <TextField required id="outlined-required" label="Due Date" sx={{ width: { xs: "100%", md: "245px" }, '& .MuiInputBase-input': { color: '#fff', }, '& .MuiInputLabel-root': { color: '#a7a7b3', }, '& .MuiInputLabel-root.Mui-focused': { color: '#fff', }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#25272b', }, '&:hover fieldset': { borderColor: '#25272b', }, '&.Mui-focused fieldset': { borderColor: '#25272b', }, }, }} />
                                        </div>
                                        <div className='d-flex flex-column flex-md-row gap-3 mb-3'>
                                            <TextField required id="outlined-required" label="Your Address" multiline maxRows={4} sx={{ width: { xs: "100%", md: "245px" }, '& .MuiInputBase-input': { color: '#fff', }, '& .MuiInputLabel-root': { color: '#a7a7b3', }, '& .MuiInputLabel-root.Mui-focused': { color: '#fff', }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#25272b', }, '&:hover fieldset': { borderColor: '#25272b', }, '&.Mui-focused fieldset': { borderColor: '#25272b', }, }, }} />
                                            <TextField required id="outlined-required" label="Mobile Number" sx={{ width: { xs: "100%", md: "245px" }, '& .MuiInputBase-input': { color: '#fff', }, '& .MuiInputLabel-root': { color: '#a7a7b3', }, '& .MuiInputLabel-root.Mui-focused': { color: '#fff', }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#25272b', }, '&:hover fieldset': { borderColor: '#25272b', }, '&.Mui-focused fieldset': { borderColor: '#25272b', }, }, }} />
                                        </div>
                                        <Button variant='contained' sx={{ backgroundColor: '#d4af37', width: { xs: "100%", md: "509px" }}}>BOOK YOUR SESSION</Button>
                                    </div>
                                </Col>
                                <Col xs={12} md={4} className='d-none d-md-block'>
                                <img style={{height:'500px', width:'100%'}} src="https://img.freepik.com/free-photo/close-up-new-born-baby-crib_23-2151004184.jpg" alt="" />
                                </Col>
                            </Row></Item>
                        </Stack>
                    </Box>
                </Container>
            </section>
            {/* <section style={{ backgroundColor: '#1a1c20' }}>jhgfdsdfghjkl</section> */}
            <Footer/>
        </div>
    )
}

export default Booking;