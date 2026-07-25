import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Blogs() {
    return (
        <div style={{ backgroundColor: '#0b0c0f' }}>
            <Header />
            <Container className='py-5' fluid="md">
                <Row className='px-md-5 py-5' style={{ border: '1px solid #d4af37' }}>
                    <Col className='text-center'>
                        <h1 style={{ color: '#d4af37' }}>Newborn Composites - The Secret Revealed</h1>
                        <p className='mx-md-5'>Have you ever wondered how we get photos of babies sleeping in a swing hanging from a branch? Or most importantly, how the baby can be safe so high above the ground?</p>
                        <img className='img-fluid my-4' height={'700px'} src="https://static.wixstatic.com/media/3747ef_d62b9bb2c2714613ac03b52e5aadf29b~mv2.jpg" alt="hi" />
                        <h3 className='text-start mx-md-5' style={{ fontStyle: 'italic' }}>With the magic of newborn composites!</h3>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>And plenty of experience and education on newborn safety, of course!</p>
                        <h3 className='ext-start mx-md-5' style={{ fontWeight: 'bold' }}>WHAT IS A NEWBORN COMPOSITE?</h3>
                        <p className='ext-start mx-md-5'>A composite is an image that has been skilfully assembled from two or more images. <span style={{ fontWeight: 'lighter' }}>This special editing technique is used to create dreamy scenes and adorable poses that wouldn’t be possible (or safe) otherwise. </span></p>
                        <p className='ext-start mx-md-5' style={{ fontWeight: 'lighter' }}>Hands and arms of spotters or assistants supporting the baby in place during a photoshoot session are removed in post-processing and sometimes, a digital background is added to make it even more magical.</p>
                        <Row className='mx-4'>
                            <Col className='mb-4' sm={6}>
                                <img className='img-fluid rounded' src="https://hellophotographyaustin.com/wp-content/uploads/2024/06/baby-photography-cedar-park-texas-1-scaled.jpg" height={'400px'} alt="" />
                            </Col>
                            <Col className='mb-4' sm={6}>
                                <img className='img-fluid rounded' src="https://hellophotographyaustin.com/wp-content/uploads/2024/06/baby-photography-cedar-park-texas-1-scaled.jpg" height={'400px'} alt="" />        </Col>
                        </Row>
                        <Row className='mx-4'>
                            <Col className='mb-4' sm={6}>
                                <img className='img-fluid rounded' src="https://media.istockphoto.com/id/1408003931/photo/newborn-girl-photoshoot.jpg?s=612x612&w=0&k=20&c=AZ66qZjjTdT3J7HWx5GNJ7DqVjYE4qM1T3UngvoHmTE=" height={'349px'} alt="" />
                            </Col>
                            <Col className='mb-4' sm={6}>
                                <img className='img-fluid rounded' src="https://media.istockphoto.com/id/1408003931/photo/newborn-girl-photoshoot.jpg?s=612x612&w=0&k=20&c=AZ66qZjjTdT3J7HWx5GNJ7DqVjYE4qM1T3UngvoHmTE=" height={'349px'} alt="" />
                            </Col>
                        </Row>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>The photo of the newborn on the floral swing (on top) is composited by blending multiple images, such as, of the baby posed on a bean bag or a bed setting, the tree branch, the swing and a textured backdrop. All these are added in post-production.</p>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>The end result is a gorgeous portrait of a newborn in a peaceful floral scene.</p>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>Similarly, the nest image is composited by blending images of the baby in a bowl shot during the session, eggs and twigs in bowl shot without the baby in it as they are sharp and not safe with newborns and finally a textured backdrop.</p>
                        <Row className='mx-4'>
                            <Col className='mb-4' sm={6}>
                                <img className='img-fluid rounded' src="https://media.istockphoto.com/id/1408003931/photo/newborn-girl-photoshoot.jpg?s=612x612&w=0&k=20&c=AZ66qZjjTdT3J7HWx5GNJ7DqVjYE4qM1T3UngvoHmTE=" height={'349px'} alt="" />
                            </Col>
                            <Col className='mb-4' sm={6}>
                                <img className='img-fluid rounded' src="https://media.istockphoto.com/id/1408003931/photo/newborn-girl-photoshoot.jpg?s=612x612&w=0&k=20&c=AZ66qZjjTdT3J7HWx5GNJ7DqVjYE4qM1T3UngvoHmTE=" height={'349px'} alt="" />
                            </Col>
                        </Row>
                        <h3 className='text-start mx-md-5' style={{ fontWeight: 'bold' }}>WHY DO WE USE COMPOSITES WITH NEWBORNS?</h3>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>Safety is first priority! You would be surprised to know that these newborns are not actually in those adorable poses by themselves all the time. It’s not safe to pose them with their head propped up without support or it’s definitely not safe to put them in a basket hanging from above!<br />That’s why it is so important to work with a <u>newborn photographer</u> who knows what they’re doing and how to handle such poses.</p>
                        {/* <Row className=''>
                            <Col className='' sm={6}>
                                <img src="https://media.istockphoto.com/id/1408003931/photo/newborn-girl-photoshoot.jpg?s=612x612&w=0&k=20&c=AZ66qZjjTdT3J7HWx5GNJ7DqVjYE4qM1T3UngvoHmTE=" height={'349px'} alt="" />
                            </Col>
                            <Col sm={6}>
                                <img src="https://media.istockphoto.com/id/1408003931/photo/newborn-girl-photoshoot.jpg?s=612x612&w=0&k=20&c=AZ66qZjjTdT3J7HWx5GNJ7DqVjYE4qM1T3UngvoHmTE=" height={'349px'} alt="" />
                            </Col>
                        </Row> */}
                        <Row>
                            <Col>
                                <img className='img-fluid my-4' height={'698px'} src="https://www.raminamagid.com/wp-content/uploads/2024/03/newborn-photoshoot-ideas-10.jpg" alt="" />
                            </Col>
                        </Row>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>Composites give us free rein when it comes to creatively posing delicate newborns, but the most important reason for including composites in our process is the safety of each and every baby who comes to the studio.</p>
                        <h3 className='text-start mx-md-5' style={{ fontWeight: 'bold' }}>CREATIVE COMPOSITES OFFERED AT THE STUDIO</h3>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>Before each session, parents get to choose their favourite images from my portfolio and I design the session with various set ups and stylish props keeping their colour and style preferences in mind.</p>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>For composites, after the session, I carefully merge the image from the studio session with the digital backdrop or edit out the unnecessary items from the frame.</p>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>Mastering the art of editing is very important to get the lighting, shadows and textures seamlessly blended into the composite. A lot of time and effort goes into every image and parents put their trust in the photographer when they bring their baby to the studio. </p>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>So it becomes the responsibility of the photographer to deliver the best, once-in-a-lifetime photos of their newborn during such a brief and amazing stage in their life. This is why newborn portraits take a lot of time to be edited and delivered.</p>
                        <Row>
                            <Col className='mb-4'>
                                <img className='img-fluid my-4' height={'698px'} src="https://www.briliannaphotography.com/wp-content/uploads/2018/03/Aria_0121e-min.jpg" alt="" />
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <img className='img-fluid my-4' height={'698px'} src="https://images-pw.pixieset.com/elementfield/z9Ebmd5/1-bec04966-1500.jpg" alt="" />
                            </Col>
                        </Row>
                        <h3 className='text-start mx-md-5' style={{ fontWeight: 'bold' }}>SAFETY IS PRIORITY FOR ANY NEWBORN SHOOT</h3>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>Photographing newborn babies require a completely different set of skills when compared to any other genre. Newborns are delicate and unpredictable. It might seem easy to pose them once they fall asleep, but there are only so many ways to pose them that allow them to stay comfortable and look adorable!</p>
                        <p className='text-start mx-md-5' style={{ fontWeight: 'lighter' }}>Professional editing is key for a photo like this, because it opens a whole world of opportunities to be creative. If someone attempted this photo without planning for a final composite image, it wouldn’t look good and more importantly not be safe for the baby as well. </p>
                    </Col>
                </Row>
            </Container>
            <Footer />
        </div>
    )
}

export default Blogs