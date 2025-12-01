import  { useState, useEffect } from 'react';
import {  Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import CheckoutForm from './checkOutForm';
import { Link } from 'react-router-dom';
import { useAuthContext } from '../context/authContext';


const stripeKey=import.meta.env.VITE_STRIPE_PUBLISH_KEY;
const stripePromise=loadStripe(stripeKey)
const backendUrl="http://localhost:3000"



const CheckoutPage = () => {
    const location = useLocation();
    const [items, setItems] = useState([]);
    const [clientSecret,setClientSecret]=useState("")
    const {user}=useAuthContext()

    //Step 1: Get items from location or localStorage
    useEffect(()=>{
        const stateItems=location.state?.items || []

        if(stateItems && stateItems.length>0){
            //Got items from navigation by clicking buy now — save to localStorage
            localStorage.setItem("checkoutItems",JSON.stringify(stateItems))
            setItems(stateItems)
        }else{
            const savedItems=localStorage.getItem('checkoutItems')
            //On refresh, restore from localStoragecalStorage.getItem("checkoutItems")
            if(savedItems){
                setItems(JSON.parse(savedItems))
            }
        }
    },[location.state])

    //Step 2: Create Payment Intent once items are loaded
    useEffect(()=>{
        const fetchClientSecret=async ()=>{
            try{
                const config={
                    headers:{
                        Authorization:`Bearer ${user.token}`
                    }
                }
                const {data}=await axios.post(`${backendUrl}/api/payment/create-payment-intent`,{items},config)
                setClientSecret(data.clientSecret)
                console.log("client secret is successfully extracted")
            }catch(err){
                console.log(`error occured while extracting client secret key ${err}`)
            }
        }

        if(items.length>0) fetchClientSecret()
    },[items])

    // Step 3: Loading UI
    if (!items.length) {
        return (
            <div className="container text-center py-5">
                <h4>Your cart is empty or checkout session has expired.</h4>
                <p>Please go back to your cart and try again.</p>
                <Link to="/cart" className="btn btn-primary mt-3">Go to Cart</Link>
            </div>
        );
    }

    if (!clientSecret) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="mt-3">Loading payment details...</p>
            </div>
        );
    }

    // Step 4: Calculate totals
    const totalAmount = items.reduce((sum, item) => sum + item.course.price, 0);

    // Step 5: Render payment form
    return (
        <div className="container py-5">
            <div className="row g-4">
                {/* Order Summary */}
                <div className="col-lg-6">
                    <div className="card shadow-sm border-0 rounded-4">
                        <div className="card-body">
                            <h4 className="fw-bold mb-4">Order Summary</h4>

                            {items.map((item, index) => (
                                <div key={index} className="d-flex align-items-center mb-3 border-bottom pb-3">
                                    <img
                                        src={item.course.image}
                                        alt={item.course.title}
                                        className="rounded me-3"
                                        style={{ width: '80px', height: '60px', objectFit: 'cover' }}
                                    />
                                    <div className="flex-grow-1">
                                        <h6 className="fw-semibold mb-1">{item.course.title}</h6>
                                        <p className="text-muted small mb-0">{item.course.category?.name || 'General'}</p>
                                    </div>
                                    <span className="fw-bold text-primary">${item.course.price.toFixed(2)}</span>
                                </div>
                            ))}

                            <div className="d-flex justify-content-between mt-3">
                                <span className="fw-semibold">Subtotal</span>
                                <span>${totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between">
                                <span className="fw-semibold">Tax (2%)</span>
                                <span>${(totalAmount * 0.02).toFixed(2)}</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between fs-5 fw-bold">
                                <span>Total</span>
                                <span>${(totalAmount * 1.02).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment Section */}
                <div className="col-lg-6">
                    <div className="card shadow-sm border-0 rounded-4">
                        <div className="card-body">
                        <h4 className="fw-bold mb-4 text-center">Payment Details</h4>

                        <Elements stripe={stripePromise} options={{ clientSecret:clientSecret }}>
                            <CheckoutForm items={items} />
                        </Elements>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CheckoutPage



// return(
        // <div className="container py-5">
        //     <h2 className="fw-bold mb-4 text-center">Complete Your Order</h2>

        //     <Elements stripe={stripePromise} options={{clientSecret:clientSecret}}>
        //         <CheckoutForm items={items} />
        //     </Elements>
        // </div>
    // )
