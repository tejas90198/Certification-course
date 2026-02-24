const express = require('express')
const USER = require('./Database/Models/userModel')
const ConnectDB = require('./Database/dbConnect.js')
const cors = require('cors')
const FOODITEMS = require('./Database/Models/foodModel.js')

const app = express()

app.use(express.json()) // middleware
app.use(cors()) 


// Database connection
ConnectDB()

app.get("/", function (request, response) {
    response.send("Welcome to BCAQuickBite Backend Server")
})

app.post("/api/user/login", function(request, response){

    console.log('Login DAta from Client: ', request.body)

    USER.findOne({email: request.body.email, password: request.body.password })
    .then(function(result){
        console.log("Data in Database: ", result)

        if(result){
            response.status(200).send({message: "Login Successfull", data: result})
        }
        else{
            response.status(202).send({message: "Invalid Credentials"})
        }
    })
    .catch(function(err){
        console.log("Error in Login:", err)
    })
})

app.post("/api/user/register", function (request, response) {

    console.log("Data from Register Form: ", request.body)

    USER.findOne({ email: request.body.email })
    .then(function (result) {
        if (result) {
            response.status(203).json({message: "User Account Already Exist!"})
        }
        else {

            USER.create(request.body)
                .then(function (res) {
                    console.log("User data is inserted successfully: ", res)
                    response.status(200).json({message: "User Registered Successfully"})
                })
                .catch(function (err) {
                    console.log("Error while inserting user data: ", err)
                    response.status(500).send("Error while inserting user data")
                })

        }
    })
        .catch(function(){
            console.log("Some Error in REgister")
        })
})

app.post("/api/food/addFoodItem", function(request, response){
    console.log("Add Food Data From Frontend ", request.body)

    FOODITEMS.insertOne(request.body)
    .then(function(res){
        console.log("Food Item Added Successfully: ", res)
        response.status(200).json({message: "Inserted data successfully"})
    })
    .catch(function(err){
        console.log("Error while adding food item: ", err)
        response.status(500).json({message: "Error while adding food item"})
    })
})

app.get("/api/food/", function(request, response){
    FOODITEMS.find()
    .then(function(result){
        response.status(200).json(result)
    })
    .catch(function(err){
        console.log("Error while fetching food details", err)
        response.status(500).json({message: "Error while fetching food items"})
    })
})

app.delete("/api/food/deleteFoodItem/:id", function(request, response){
    console.log("Delete API is Working, ID: ", request.params)

    FOODITEMS.deleteOne({_id: request.params.id})
    .then(function(res){
        console.log("Food Item Deleted Successfully: ", res)
        response.status(200).json({message: "deleted data successfully"})
    })
    .catch(function(err){
        console.log("Error while deleting food item: ", err)
        response.status(500).json({message: "Error while deleting food item"})
    })
})

const PORT = 8000
app.listen(PORT, function (error) {
    console.log(`Your Server is running in http://localhost:${PORT}`)
})