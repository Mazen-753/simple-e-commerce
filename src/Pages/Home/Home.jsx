import React from 'react'
import Banner from '../../Componants/Banner/Banner';
import Delivery from '../../Componants/Delivery/Delivery';
import Brand from '../../Componants/Brand/Brand';
import Features from '../../Componants/Features/Features';
import Categories from '../../Componants/Categories/Categories';
import Product from '../../Componants/Product/Product';
import Client from '../../Componants/Client/Client';

const Home = () => {
    return (
        <>
            {/* Banner Component */}
            <div className="w-full min-h-[700px] bg-[#f0f2f3] flex items-center justify-center rounded-b-3xl">
                <Banner></Banner>
            </div>

            {/* Delivery component */}
            <div className='delivery-Component w-full min-h-[150px]'> 
                <Delivery ></Delivery>
            </div>

            {/* Brand Componant */}
            <div className='brand w-full min-h-[150px] mb-8 flex items-center justify-center'> 
                <Brand ></Brand>
            </div>

            {/* Features Componant  */}
            <div className="Features w-full flex items-center justify-center ">
                <Features ></Features>
            </div>

            {/* Categories Componant */}
            <div className="w-full flex items-center justify-center pt-20">
                <Categories ></Categories>
            </div>

            {/* Product Componant */}
            <div className="w-full flex items-center justify-center pt-20">
                <Product ></Product>
            </div>  

            {/* Client Componant */}
            <div className="w-full flex items-center justify-center bg-[#f0f2f3] min-h-[589px] pb-20 pt-20" >
                <Client ></Client>
            </div>

            
        </>
    );
};

export default Home;