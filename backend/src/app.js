const express=require('express')
const connectionDb=require('./config/database')
const app=express()
const cors=require('cors')
const noteModel=require("./models/note.model")
const path=require("path")
app.use(express.json())
app.use(cors())
app.use(express.static("./public"))

app.post('/notes', async (req,res)=>{
    const{title,description}=req.body

    const note=await noteModel.create({
        title,description
    })
    res.status(200).json({
        message:"note posted successfully",
        note
    })
})
app.get('/notes',async (req,res)=>{
   const note=await noteModel.find()

    res.status(200).json({
        message:"all notes are fetched succesfully",
        note

    })
})
app.delete('/notes/:id', async (req,res)=>{
    const id=req.params.id
   await noteModel.findByIdAndDelete(id)
    res.status(201).json({
        message:"deleted note"
    })

})
app.patch('/notes/:id', async (req, res) => {
    const id = req.params.id;
    
    // 1. Get the data sent from the frontend (React)
    const { title, description } = req.body; 

    // 2. Use those variables instead of hardcoded strings
    await noteModel.findByIdAndUpdate(id, {
        title: title,       // Use the title from req.body
        description: description  // Use the description from req.body
    });

    res.status(200).json({
        message: "Note updated successfully"
    });
});

app.use('*name',(req,res)=>{
    res.sendFile(path.join(__dirname+"..","../public/index.html"))
})



connectionDb()



module.exports=app