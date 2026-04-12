import axios from 'axios'
import { useState, useEffect } from 'react'
import './checkout-header.css'
import './CheckoutPage.css'
import { CheckoutHeader } from './CheckoutHeader'
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';


export function CheckoutPage({ cart, loadCartData }) {

    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState([null]);

    useEffect(() => {
        const getDeliveryOptions = async () =>{
            let response;

            response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
            setDeliveryOptions(response.data);
         
            response = await axios.get('api/payment-summary');
            setPaymentSummary(response.data);
        }
        getDeliveryOptions();

    }, [cart]);


    return (
        <>
            <title>Checkout</title>

            <div className="checkout-header">
                <CheckoutHeader />
            </div>

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    
                    <OrderSummary deliveryOptions={deliveryOptions} cart={cart} loadCartData={loadCartData}/>

                    <PaymentSummary paymentSummary={paymentSummary} loadCartData={loadCartData}/>

                </div>
            </div>
        </>
    );
}