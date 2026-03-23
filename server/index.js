require('dotenv').config()
const express = require("express")
const cors = require("cors");
const paymentRouter = require("./routes/payment");
const order = require('./models/order');
const dbConnect = require('./Config/db.config');
dbConnect()
const app = express()
app.use(cors())
app.use(express.json());
app.use("/payment", paymentRouter)

app.post("/webhook", async (req, res) => {
    const event = req.body;

    if (event.event === "charge.success") {

        const data = event.data;

        console.log("Payment successful:", data);

        // const email = data.customer.email;
        // const amount = data.amount / 100;
        // const reference = data.reference;

        // const existingOrder = await Order.findOne({ reference });
        // if (existingOrder) {
        //     return res.sendStatus(200);
        // }
        // await order.create({
        //     email,
        //     name: data.customer.first_name || "Customer",
        //     amount,
        //     product: "Mini Car Vacuum",
        //     status: "paid",
        //     reference
        // })
    }

    res.sendStatus(200);
});

let port = process.env.PORT || 4000
app.listen(port, () => {
    console.log(`Server is running at ${port}`);

})