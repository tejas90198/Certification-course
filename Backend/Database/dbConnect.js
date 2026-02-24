const mongoose = require('mongoose');
const mongoURL = 'mongodb://localhost:27017/BCASnack';

function ConnectDB() {
mongoose.connect(mongoURL)
.then(function(){
    console.log("MongoDB connected successfully");
})
.catch(function(err){
    console.log("MongoDB connection error: " + err);
});
}

module.exports = ConnectDB;