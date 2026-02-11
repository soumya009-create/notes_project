import { useState,useEffect } from 'react'
import Note from './components/Note'
import axios from 'axios';
import {toast } from 'react-toastify';


function App() {
    const [note, setnote] = useState([])
    const [title, settitle] = useState("")
    const [description, setdescription] = useState("")
    // const [updation, setupdation] = useState(false)
    // const [ntitle, setntitle] = useState("")
    // const [ndescription, setndescription] = useState("")
    function update(id,newtitle,newdes) {
      
    
      axios.patch(`https://notes-project-q2d1.onrender.com/notes/${id}`, {
        title:newtitle,
        description:newdes
      }).then(() => {
        
        console.log("note updated");
        fetch();
      
      });
    
    }
    
    // function handleNewsubmit(e,id){
    //   e.preventDefault();
     
    //   console.log(ntitle)
    //   console.log(ndescription)
    //   update(id)      
    //   setupdation(false)
    //   setndescription("")
    //   setntitle("")
    //   fetch()
    // }
    function  ondelete(id){
         axios.delete(`https://notes-project-q2d1.onrender.com/notes/${id}`).then(()=>{
          console.log("one note deleted")
          toast.error("Note Deleted Successfully")
          fetch()
         })
    }
    function get(){
       axios.post("https://notes-project-q2d1.onrender.com/notes",{title:title,description:description}).then((res)=>{
        console.log(" a note created")
        fetch()
       })
    }
    function handleSubmit(e){
       e.preventDefault()
       get()
        toast.success("note added succesfully")
       settitle("")
       setdescription("")


    }
    
    function fetch(){
      axios.get("https://notes-project-q2d1.onrender.com/notes").then((res)=>{
        console.log(res.data)  // <-- ADD THIS
        setnote(res.data.note)
      })
    }
    

      useEffect(()=>{
        fetch()
},[])
    
  return(
   <div className='h-screen w-screen bg-[#1f1f1f] p-5 flex flex-col gap-3 relative'>
    <form  onSubmit={(e)=>{
      handleSubmit(e)
    }}
    className='flex flex-col p-4 gap-2 items-center w-fit border border-white rounded-xl bg-blue-950'>
     <input  value={title} onChange={
      (e)=>{
        settitle(e.target.value)
      }
     }
      type="text" placeholder='enter you title'  className='border border-white w-fit text-white p-2 rounded-xl'/>
     <input  value={description} onChange={(e)=>{setdescription(e.target.value)}}
     type="text" placeholder='enter description' className='border border-white w-fit text-white p-2 rounded-xl' />
     <button className='w-fit border rounded-xl p-1.5 cursor-pointer text-center border-white bg-blue-500 '>add note</button>
    </form>
    <div className="notes flex flex-wrap gap-2">
     {
       note.map((elem,key)=>{
        return <Note title={elem.title} description={elem.description} id={elem._id} key={key}
        onDelete={ondelete}
        updation={update}
        />
       })
     }
    </div>

  
   </div>
  )
}

export default App
