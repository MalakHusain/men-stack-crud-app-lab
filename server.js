// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const mongoose = require("mongoose")
const Food = require('./models/Food')
const methodOverride = require('method-override')
const morgan = require('morgan')
const dns = require("dns")
dns.setServers(["8.8.8.8", "1.1.1.1"])

async function conntectToDB(){ //connection to the database
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}


conntectToDB() // connect to database


// Middleware
app.use(express.static('public')); //all static files are in the public folder
app.use(express.urlencoded({ extended: false })); // this will allow us to see the data being sent in the POST or PUT
app.use(methodOverride('_method'))
app.use(morgan('dev'))


// Routes go here
app.get('/test',(req,res)=>{
    res.send('Test')
})


app.get('/',(req,res)=>{
    res.render('homepage.ejs')
})


app.get('/foods/new', (req,res)=>{
    res.render('food-create.ejs')
})


app.post('/foods', async (req,res)=>{
    try{
        const createdFood = await Food.create(req.body)
        res.redirect('/foods')
    }
    catch(err){
        console.log(err)
        res.status(500).send('Failed to create food.')
    }
})


app.get('/foods', async (req,res)=>{
    const allFoods = await Food.find()
    res.render('all-foods.ejs',{foods: allFoods})
})


app.get('/foods/:id', async (req,res)=>{
    const foundFood = await Food.findById(req.params.id)
    res.render('foods-details.ejs',{food: foundFood})
})


app.get('/foods/:id/edit', async (req,res)=>{
    const foundFood = await Food.findById(req.params.id)
    res.render('edit-food.ejs', {food: foundFood})
})


app.put('/foods/:id', async (req,res)=>{
    const updatedFood = await Food.findByIdAndUpdate(req.params.id, req.body)
    res.redirect(`/foods/${req.params.id}`)
})


app.delete('/foods/:id', async(req,res)=>{
    await Food.findByIdAndDelete(req.params.id)
    res.redirect('/foods')
})


app.listen(3000,()=>{
    console.log('App is Running')
}) // listen on port 3000