import React, { useEffect, useState } from 'react'
import './App.css'
import AddCircleIcon from '@mui/icons-material/AddCircle';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import axios from 'axios';
const Notes = () => {
  const[notes,setnotes]=useState([]);
  const[note,setnote]=useState("");
  const[title,settitle]=useState("");
  const[description,setdescription]=useState("");
  const[createdatetime,setcreatedatetime]=useState("");
  const[updatedatetime,setupdatedatetime]=useState("");
  const[noteid,setnoteid]=useState("");
  const[edit,isedit]=useState("");
  const[editid,seteditid]=useState("");
  const[edittitle,setedititle]=useState("");
  const[editdescription,seteditdescription]=useState("");
  const[add,setadd]=useState(false);
  

  const startedit=(note)=>{
     seteditid(note._id);
     setedititle(note.title);
     seteditdescription(note.description);
  }
  const createnote=async(e)=>{
    e.preventDefault();
    try{
          const note=await axios.post("http://127.0.0.1:5500/createnote",{
          title,
          description
        })
        settitle("");
        setdescription("");
        setcreatedatetime("");
        setupdatedatetime("");
        setadd(false);
        getnote();
    }
    catch(err){
      console.log(err);
    }
  }
  const getnote=async()=>{
    try{
        const getnote=await axios.get("http://127.0.0.1:5500/getnote");
        setnotes(getnote.data);
    }
    catch(err){
      console.log(err); 
    }
  }
  const deletenote=async(id)=>{
    try{
      await axios.delete(`http://127.0.0.1:5500/deletenote/${id}`);
      getnote();
    }
    catch(err){
      console.log(err);
    }
  }
  const saveEdit=async(id)=>{
    try{
       const noteupdate=await axios.put(`http://127.0.0.1:5500/updatenote/${id}`,{
        title:edittitle,
        description:editdescription
       });
       seteditid(null);
       getnote();
    }
    catch(err){
      console.log(err);
    }
  }
  useEffect(()=>{
     getnote();
  },[])
  return (
    <>
      <div className='main'>
        <div className='header'>
           Notes <button className='addbtn'onClick={()=>setadd(true)} > <AddCircleIcon style={{ fontSize: 40, color: "#fbc605ff", marginTop:"1px"}}/></button></div>
           <form onSubmit={createnote}>
          {add&&
           <div className="bodydiv">
             <div className="container">
              <h1 className="title">Title: <input type='text' value={title} onChange={(e)=>settitle(e.target.value)} /></h1>
              <label>Description:</label><textarea value={description} onChange={(e)=>setdescription(e.target.value)} />
               <button type="submit"className='add'>Add</button>
             </div>
            
           </div>
           }</form>
         <div className='bodydiv'>
            {notes.map((t,idx)=>(
              <div className="container"key={idx}>
                <div className="enclose">
                  {editid==t._id?(
                  <>
                   <h1 className="title">Title: <input type='text'value={edittitle} onChange={(e)=>setedititle(e.target.value)}/></h1>
                    <SaveIcon style={{ color: 'lightgreen', cursor: 'pointer', marginLeft: "65%" }} onClick={() => saveEdit(t._id)} />
                  </>)
                  :
                  (
                  <>
                  <h1 className="title">Title: <input type='text'value={t.title} readOnly/></h1>
                  <EditIcon style={{ color: 'white', cursor: 'pointer',marginLeft:"65%" }} onClick={()=>startedit(t)}/>
                  </>)
                  }
                   
                   
                   <DeleteIcon style={{ color: 'white', cursor: 'pointer', marginLeft:"10px"}}  onClick={()=>deletenote(t._id)}/>
                </div>
                 <p>Created at: {new Date(t.createdAt).toLocaleString()}</p>
                 <p>Updated at: {new Date(t.updatedAt).toLocaleString()}</p>
                 {editid==t._id?(
                  <>
                    <label>Description:</label><textarea value={editdescription} onChange={(e)=>seteditdescription(e.target.value)}/>
                  </>
                  ):(
                  <>
                      <label>Description:</label><textarea value={t.description} readOnly/>
                  </>)}
             </div>
            ))}
        </div>
      </div>
    </>
  )
}

export default Notes;
