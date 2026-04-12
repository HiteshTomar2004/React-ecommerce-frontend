import axios from 'axios';
import { Header } from '../../components/Header';
import './HomePage.css';
import { useEffect, useState } from 'react';
import { ProductsGrid } from './ProductsGrid';

export function HomePage({cart, loadCartData}) {
    const[products, setProducts] = useState([]); 
    
    //useEffect should not return a promise so let the arrow function of useEffect as is
    useEffect(()=>{
        const getHomePageData = async () =>{
            const response = await axios.get('/api/products')
                setProducts(response.data); 
        }
        getHomePageData();
        },[]);
    
    return (
        <>
            <title>Ecommerce project</title>

            <Header cart={cart} />

            <div className="home-page">
                <ProductsGrid 
                    products={products}
                    loadCartData={loadCartData}    
                />
            </div>
        </>
    )
}