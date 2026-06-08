import React, { useState } from 'react'
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { Box, Button } from '@mui/material';
import Header from '../components/Header';
import Footer from '../components/Footer';


function Gallery() {
    const itemData = [
        {
            img: 'https://memoriesbybarkha.com/wp-content/uploads/2022/03/1-Memories-By-Barkha-one-year-baby-photoshoot-2.jpg',
            title: 'newborn',
        },
        {
            img: 'https://www.shutterstock.com/image-photo/newborn-baby-girl-swaddle-blanket-600nw-2639933813.jpg',
            title: 'newborn',
        },
        {
            img: 'https://images.squarespace-cdn.com/content/v1/51301aabe4b0784c3f1efa0c/1724436545653-CAPXDBDR2CRGVN6COYXF/charlottematernitynewbornphotographer_002_priscillagreenphotography.jpg',
            title: 'newborn',
        },
        {
            img: 'https://www.photojaanic.com/blog/wp-content/uploads/sites/2/2025/11/image15.jpg',
            title: 'newborn',
        },
        {
            img: 'https://images-pw.pixieset.com/site/BAxvyK/bwOPMM/DSC05898copy-8db93499-1500.jpg',
            title: 'newborn',
        },
        {
            img: 'https://www.stephanyficut.com/wp-content/uploads/2023/03/Lillian-rhapsody-newborn-portrait.jpg',
            title: 'newborn',
        },
        {
            img: 'https://diqmdwhttngxa.cloudfront.net/61068/21829/Zamora_Newborn_Session_Fixed-0209_960.jpg',
            title: 'newborn',
        },
        {
            img: 'https://images.squarespace-cdn.com/content/v1/55d1b0cce4b0e7d52e787a41/1729953605370-2ZOGHU74D1BS7XNWU68T/Prashiv+Newborn+Baby+Photoshoot+%E2%9D%A4+NiddledyNoddledy.com+~+Bumps+to+Babies+Photography%2C+Kolkata+-+02+.jpg',
            title: 'newborn',
        },
        {
            img: 'https://images.squarespace-cdn.com/content/v1/5c5f512316b64004883e5bf7/1684324605918-KHNYFB64O4US8NF7MYU7/baby-photoshoot-slough-0611.jpg',
            title: 'newborn',
        },
        {
            img: 'https://brenayafayephotography.com/wp-content/uploads/2024/06/BFP_2311.jpg',
            title: 'newborn',
        },
        {
            img: 'https://diqmdwhttngxa.cloudfront.net/63706/11877/Fairfield%20County%20Newborn%20Photographer01_3000.jpg',
            title: 'newborn',
        },
        {
            img: 'https://theportrait.company/wp-content/uploads/2025/11/natural-outdoor-maternity-shoot.webp',
            title: 'maternity',
        },
        {
            img: 'https://melindagilmore.com/wp-content/uploads/2025/05/dsc_2005_copy.jpg',
            title: 'newborn',
        },
        {
            img: 'https://whitneyobrien.com/wp-content/uploads/2024/07/16-7621-post/WhichTypeOfNewbornPhotoSessionIsBest05-1024x683.jpg',
            title: 'family',
        },
        {
            img: 'https://images.squarespace-cdn.com/content/v1/63c1a1ac36296d6eb7f40ffb/1739197471356-3M2URDHW1K52Y6B5E246/stalbans-hertfordshire-newborn-photographer-kimrosephotography+%286%29.jpg?format=750w',
            title: 'family',
        },
        
    ];
    const [filter,setFilter]=useState('all')
    const filterItem=filter==='all'?itemData:itemData.filter(item=>item.title===filter)
    return (
        <div className='' style={{ background: '#111316' }}>
            <Header/>
            <h6 className='text-center pt-4' style={{ color: '#d4af37' }}>Our Photographs</h6>
            <h2 className='text-center pb-4'>A Treasury of Captured Memories </h2>     
            <Box sx={{ width: '92%', maxWidth: 1200, margin: 'auto' }}>
                 <div className='d-flex justify-content-evenly mx-4 py-4'>
                <Button onClick={()=>setFilter('all')} className='g-button' variant='contained' sx={{ backgroundColor: '#0b0c0f', borderRadius: '20px' }}>All</Button>
                <Button onClick={()=>setFilter('newborn')} className='g-button' variant='contained' sx={{ backgroundColor: '#0b0c0f', borderRadius: '20px'  }}>Newborn</Button>
                <Button onClick={()=>setFilter('family')} className='g-button' variant='contained' sx={{ backgroundColor: '#0b0c0f', borderRadius: '20px'  }}>Family</Button>
                <Button onClick={()=>setFilter('maternity')} className='g-button' variant='contained' sx={{ backgroundColor: '#0b0c0f', borderRadius: '20px'  }}>Maternity</Button>
            </div>
                <ImageList variant="masonry" cols={4} gap={12}>
                    {filterItem.map((item) => (
                        <ImageListItem key={item.img} sx={{ borderRadius: '16px', overflow: 'hidden' }}
                        >
                            <img
                                srcSet={`${item.img}?w=400&fit=crop&auto=format&dpr=2 2x`}
                                src={`${item.img}?w=400&fit=crop&auto=format`}
                                alt={item.title}
                                loading="lazy"
                                className="gallery-img"
                            />
                        </ImageListItem>
                    ))}
                </ImageList>
            </Box>
            <Footer/>
        </div>
    )
}

export default Gallery