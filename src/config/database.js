const mongoose = require("mongoose")
const projectName = "interview-ai"



async function connectToDB() {

    try {
        await mongoose.connect(`${process.env.MONGO_URI}/${projectName}`)

        console.log("Connected to Database")
    }
    catch (err) {
        console.log("Error connecting to Database: ", err.message)
    }
}

module.exports = connectToDB