import React, { useState } from 'react';
import {toast } from 'react-toastify';
const Note = (props) => {
  const [ntitle, setntitle] = useState("");
  const [ndes, setndes] = useState("");
  const [upp, setupp] = useState(false);

  const handleEditClick = () => {
    // console.log("Editing Note ID:", props.id); // Check if ID exists
    setntitle(props.title);
    setndes(props.description);

    setupp(true);
  };

  function handleNewsubmit(e) {
    e.preventDefault();
    console.log("Submitting Update:", { id: props.id, ntitle, ndes });
    
    if (!props.id) {
      console.error("Error: Note ID is undefined!");
      return;
    }

    props.updation(props.id, ntitle, ndes);
    toast.success("Note Updated Successfully")
    setupp(false);
  }

  return (
    <div className='w-64 shrink-0 px-5 py-4 rounded-xl bg-[#ac9f9f] flex flex-col items-center relative shadow-lg '>
      <div className='flex flex-col gap-2 w-full'>
        <h1 className='text-2xl font-bold break-words'>{props.title}</h1>
        <p className='text-gray-800 break-words'>{props.description}</p>
        
        <div className='flex gap-2 mt-4'>
          <button className='flex-1 p-1 rounded-lg bg-red-500 text-white' onClick={() => props.onDelete(props.id)}>Delete</button>
          <button className='flex-1 p-1 rounded-lg bg-green-600 text-white' onClick={handleEditClick}>Update</button>
        </div>
      </div>

      {upp && (
        <form className='absolute inset-0 bg-amber-900 p-3 h-fit rounded-xl flex flex-col items-center justify-center gap-2 z-10'
          onSubmit={handleNewsubmit}>
          <input 
            value={ntitle} 
            onChange={(e) => setntitle(e.target.value)}
            placeholder='New title' 
            className='w-full text-white p-2 rounded-lg bg-black/20 border border-white' 
          />
          <input 
            value={ndes} 
            onChange={(e) => setndes(e.target.value)}
            placeholder='New description' 
            className='w-full text-white p-2 rounded-lg bg-black/20 border border-white' 
          />
          <div className='flex gap-2 w-full'>
            <button type="submit" className='flex-1 bg-blue-500 text-white p-1 rounded-lg'>Save</button>
            <button type="button" onClick={() => setupp(false)} className='flex-1 bg-gray-500 text-white p-1 rounded-lg'>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Note;