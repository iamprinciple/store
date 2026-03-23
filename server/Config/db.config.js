const mongoose = require("mongoose")

const dbConnect = async() =>{
    try {
        const connection = await mongoose.connect(process.env.URI)
        if (connection) {
            return console.log("Mongoose is connected");
            
        }
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = dbConnect