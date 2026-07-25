import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { Button, Container, TextField } from '@mui/material';
import { Col, Row } from 'react-bootstrap';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { Link } from 'react-router-dom';

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#111316',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: 'inherit',
    boxShadow: '0px 3px 10px rgba(0,0,0,0.5)'
}));
function Auth({ register }) {
    return (
        <div>
            <Header />
            <section className='p-5 d-flex justify-content-between' style={{ backgroundColor: '#0b0c0f' }}>
                <Container sx={{ backgroundColor: 'transparent' }}>
                    <Box sx={{ width: '100%' }}>
                        <Stack spacing={2}>
                            <Item><Row>
                                <Col xs={12} md={8} className="pt-3">
                                    <div className="py-5 px-3 px-md-5" style={{ textAlign: 'start', marginInline: "auto", paddingInline: "1rem" }}>
                                        {register ? <>
                                            <p className='mb-3 px-1' style={{ color: '#d4af37', fontSize: '10px', border: '2px solid #d4af37', borderRadius: '20px', width: '59px' }}>SIGN UP</p>
                                            <h2 className='mb-3'>Create Your<br />Own Account</h2>
                                            <p className='mb-5' style={{ fontStyle: 'italic' }}>  Sign up to book unforgettable photo sessions</p>
                                        </> : <>
                                            <p className='mb-3 px-1' style={{ color: '#d4af37', fontSize: '10px', border: '2px solid #d4af37', borderRadius: '20px', width: '49px' }}>SIGN IN</p>
                                            <h2 className='mb-3'>Welcome Back<br />To Studio Realms</h2>
                                            <p className='mb-5' style={{ fontStyle: 'italic' }}>Sign in to manage your bookings and treasured memories.</p>
                                        </>}
                                        {register && <div className='d-flex flex-column flex-md-row gap-3 mb-3'>
                                            <TextField fullWidth required id="outlined-required" label="Your Name" sx={{ '& .MuiInputBase-input': { color: '#fff', }, '& .MuiInputLabel-root': { color: '#a7a7b3', }, '& .MuiInputLabel-root.Mui-focused': { color: '#fff', }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#25272b', }, '&:hover fieldset': { borderColor: '#25272b', }, '&.Mui-focused fieldset': { borderColor: '#25272b', }, }, }} />
                                        </div>}
                                        <div className='d-flex flex-column flex-md-row gap-3 mb-3'>
                                            <TextField fullWidth required id="outlined-required" label="Your Email" sx={{ '& .MuiInputBase-input': { color: '#fff', }, '& .MuiInputLabel-root': { color: '#a7a7b3', }, '& .MuiInputLabel-root.Mui-focused': { color: '#fff', }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#25272b', }, '&:hover fieldset': { borderColor: '#25272b', }, '&.Mui-focused fieldset': { borderColor: '#25272b', }, }, }} />
                                        </div>
                                        <div className='d-flex flex-column flex-md-row gap-3 mb-3'>
                                            <TextField fullWidth required id="outlined-required" label="Your Password" sx={{ '& .MuiInputBase-input': { color: '#fff', }, '& .MuiInputLabel-root': { color: '#a7a7b3', }, '& .MuiInputLabel-root.Mui-focused': { color: '#fff', }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#25272b', }, '&:hover fieldset': { borderColor: '#25272b', }, '&.Mui-focused fieldset': { borderColor: '#25272b', }, }, }} />
                                        </div>
                                        <Button fullWidth variant='contained' sx={{ backgroundColor: '#d4af37' }}>Sign In Your Account</Button>
                                        {register ? <p className='mt-2' style={{ fontSize: '12px' }}>Already have an account? <Link to={'/l'} style={{ color: '#d4af37' }}>sign in</Link></p> : <p className='mt-2' style={{ fontSize: '12px' }}>Don't have an account? <Link to={'/r'} style={{ color: '#d4af37' }}>sign Up</Link></p>}

                                    </div>
                                </Col>
                                <Col xs={12} md={4} className='d-none d-md-block'>
                                    <img className="img-fluid h-100" style={{ objectFit: "cover" }} src="https://images.squarespace-cdn.com/content/v1/6583191ff54f8b5dcd605a8b/8df5b32e-78fa-4baf-b4fa-05ac82bb5b82/mother-father-kiss-and-baby-black-backdrop.jpg" alt="" />
                                </Col>
                            </Row></Item>
                        </Stack>
                    </Box>
                </Container>
            </section>
            <Footer />
        </div>
    )
}

export default Auth