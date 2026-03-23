const express = require("express")
const axios = require("axios")
const paymentRouter = express.Router();
PAYSTACK_SECRET="sk_test_02a5e73a10f8880b5422ece0feeacee74ecf48fa"

paymentRouter.post("/pay", async (req, res) => {
    
    const { email, amount } = req.body;
    
    try {
        const response = await axios.post(
            "https://api.paystack.co/transaction/initialize", {
            email,
            amount: amount * 100,
            callback_url: "http://localhost:5173/success"
        },{
            headers:{
                Authorization: `Bearer ${PAYSTACK_SECRET}`,
                "Content-Type": "application/json"
            }
        }
        );
        res.json({
            url: response.data.data.authorization_url
        })
    } catch (error) {
        console.log(error.message);
        res.status(500).send("Payment error")
    }
})


module.exports= paymentRouter