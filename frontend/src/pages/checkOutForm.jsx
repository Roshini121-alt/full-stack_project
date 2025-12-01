import { useStripe,useElements,PaymentElement } from "@stripe/react-stripe-js"
import { useState } from "react"

const CheckoutForm=({items})=>{
    const [isLoading,setIsloading]=useState(false)
    const [message,setMessage]=useState("");
    const stripe=useStripe()
    const elements=useElements()

    const handleSubmit=async (e)=>{
        e.preventDefault()
        setIsloading(true)

        if (!stripe || !elements) {
            setIsloading(false);
            return;
        }

        //validations
        //  If Stripe returns an immediate error BEFORE redirect
        try {
            const { error } = await stripe.confirmPayment({
                //'Elements' instance thats used to create the express checkout element
                elements,
                confirmParams: {
                return_url: `${window.location.origin}/payment-success`,
                },
            });

            if (error) {
                console.error("Stripe payment error:", error);
                const errorMessage = error.message || "Payment failed";

                // Show message on current page
                setMessage(error.message);

                // Redirect to failed page with query param
                window.location.href = `${window.location.origin}/payment-failed?reason=failed&msg=${encodeURIComponent(errorMessage)}`;
            }
        } catch (err) {
            console.error("Unexpected payment error:", err);
            const errorMessage = err.message || "Payment failed unexpectedly";
            window.location.href = `${window.location.origin}/payment-failed?reason=failed&msg=${encodeURIComponent(errorMessage)}`;
        }

        setIsloading(false);
    };

    return (
        <form id="course-payment" onSubmit={handleSubmit} className="card shadow p-4">
            <PaymentElement id="course-payment-element" />
            <button
                disabled={isLoading || !elements || !stripe}
                id="submit"
                className="btn btn-success w-100 mt-4"
            >
                {isLoading ? (
                <span className="spinner-border spinner-border-sm me-2"></span>
                ) : (
                "Pay Now"
                )}
            </button>
            {message && <div className="alert alert-danger mt-3">{message}</div>}
        </form>
    );
}

export default CheckoutForm

