const mongoose=require('mongoose')

const noteSchema=new mongoose.Schema({
    title:String,
    description:String
})
const noteModel=mongoose.model("note-vesel",noteSchema)


module.exports=noteModel