import axios from 'axios'
import { useState, useEffect } from 'react'
import './checkout-header.css'
import './CheckoutPage.css'
import { CheckoutHeader } from './CheckoutHeader'
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';


export function CheckoutPage({ cart }) {

    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState([null]);

    useEffect(() => {
        //can group both functions in one and make response from const to let
        const getDeliveryOptions = async () =>{
            const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
            setDeliveryOptions(response.data);
        }
        getDeliveryOptions();

        const getPaymentSummary = async ()=>{
            const response = await axios.get('api/payment-summary');
            setPaymentSummary(response.data);
        }
        getPaymentSummary();
    }, []);


    return (
        <>
            <title>Checkout</title>

            <div className="checkout-header">
                <CheckoutHeader />
            </div>

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    
                    <OrderSummary deliveryOptions={deliveryOptions} cart={cart}/>

                    <PaymentSummary paymentSummary={paymentSummary}/>

                </div>
            </div>
        </>
    );
}