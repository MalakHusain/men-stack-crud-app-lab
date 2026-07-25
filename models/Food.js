const mongoose = require('mongoose')


// Schema
const foodSchema = new mongoose.Schema({
    name:{
        type: String
    },

    description:{
        type: String
    },

    calories:{
        type: Number
    },

    price:{
        type: Number
    }
})


// model
const Food = mongoose.model('Food',foodSchema)

module.exports = Food