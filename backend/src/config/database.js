const mongoose=require('mongoose')

function connectionDb(){
    mongoose.connect('mongodb+srv://soumya:NEMRHrnjMlm3UUXo@cluster0.ohlv0li.mongodb.net/day-9').then(()=>{
        console.log("database connected successfully");
    })
}

module.exports=connectionDb