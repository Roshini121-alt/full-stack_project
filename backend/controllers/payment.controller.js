import dotenv from "dotenv"
dotenv.config()
import Stripe from "stripe"

const stripeObj=new Stripe(process.env.STRIPE_SECRET_KEY_1)

export const createPaymentIntent=async (req,res)=>{
    // Extract amount and items from frontend (sent via POST)
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items provided" });
    }

    // Calculate total amount in smallest currency unit (e.g., paise or cents)
    console.log("items received for payment:",items)
    const amount = items.reduce((sum, item) => sum + item.course.price * 100, 0); // multiply by 100 for INR/USD
    console.log("amount to pay:",amount)

    if (amount <= 0) {
      return res.status(400).json({ message: "Invalid total amount" });
    }

    try{
        const args={
            amount:amount,
            currency:'usd',
            automatic_payment_methods:{
                enabled:true
            }
        }
        //create payment intent
        const paymentIntent=await stripeObj.paymentIntents.create(args)

        //get client secret from intent
        console.log("client secret for payment:",paymentIntent.client_secret)

        //return client secret to frontend
        res.status(200).json({clientSecret:paymentIntent.client_secret})
    }catch(err){
        console.error("❌ Error creating payment intent:", err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
}