import React, { useEffect, useState } from 'react'
import "./index.css"
import axios from 'axios';
import { useParams } from 'react-router';
import {getAuth} from "../../../helper/index"
import Decode_Token from './../../../utils/index';
import toast, { Toaster } from 'react-hot-toast';
import TextSpinner from '../../../Components/Spinner/Spinner';
import { API_URL } from '../../../Constants';
function Doctors() {
    const {id} =useParams()
    const token=getAuth();
    const [isLoading,setIsloading]=useState(false)
    const userData=Decode_Token(token)
    const [isOpen, setIsOpen] = useState(false);
    const [Data,setData]=useState([]);
    const [Sechdule , setSchdule]=useState({
        results:[],
        err:null
      })
    const [selected,setSelected]=useState('');
    const [Doctors,setDoctors]=useState({
      reults: [],
      err:null
    })
    const openModel=async(id) => {
        const t = await getScheduleById(id)
        if( t)
        {
            setIsOpen(true)
            const filterd = Doctors.reults.filter(d => d.id === id);
            setData(filterd);
        }
    }

    const getScheduleById=async(id) => {
      setIsloading(true)
      try {
        const res=await axios.get(`http://localhost:5177/api/Clinic/DoctorSchedule${id}`)
        setSchdule({...Sechdule,results:res.data})
        console.log(res.data);
        setIsloading(false)
        return true
      } catch (err) {
        console.log(err);
        setIsloading(false)
        toast.error("No Schdule for this Doctor yet",{
            position:"top-center",
            style:{backgroundColor:'red', color:'white'},
            duration:2500
          })
        return false
      }
    }
    const timeMap=(shift) => {
      if(shift === 1)
      {
        return "8:00 AM to 11:00 AM"
      }
      else if(shift === 2){
        return "11:00 AM to 2:00 PM"
    }
    else if(shift === 3){
      return "2:00 PM to 5:00 PM"
    }
    else if(shift===4){
      return "5:00 PM to 8:00 PM"
    }
  }
    
   const closeModel=() => {
     setIsOpen(false)
   }
   const formatDate = (isoDateStr) => {
    const date = new Date(isoDateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
   
  function getNextDateForDay(dayName) {
    const dayMap = {
      Sunday: 0,
      Monday: 1,
      Tuesday: 2,
      Wednesday: 3,
      Thursday: 4,
      Friday: 5,
      Saturday: 6,
    };
  
    const normalizedDay = dayName.trim();
    const targetDay = dayMap[normalizedDay];
    if (targetDay === undefined) return null;
  
    const today = new Date();
    const todayDay = today.getDay();
  
    const daysToAdd = (targetDay - todayDay + 7) % 7 || 7;
  
    const nextDate = new Date();
    nextDate.setDate(today.getDate() + daysToAdd);
    return nextDate;
  }
  const BookNow=async() => {
  setIsloading(true);
    try {
      const res=await axios.post("http://localhost:5177/api/Appointment",{
        sId:selected,
        id:userData.sub
      })
      console.log(res);
      setIsloading(false);
      setIsOpen(false)
      toast.success("Your Request for booking has been sent successfully",{
        position:"top-center",
        style:{backgroundColor:'green', color:'white'},
        duration:2500
      })
    } catch (error) {
      console.log(error);
      
    }
  }
   Sechdule.results.sort((a, b) => {
    const aWordCount = a.day.length;
    const bWordCount = b.day.length;
    
    return   bWordCount -aWordCount; 
  });
  
  
    
   useEffect(() => {
    axios
    .get(`http://localhost:5177/api/Doctor/by-department/${id}`)
    .then((res) => {
      setDoctors({...Doctors,reults: res.data.data})
      
    }).catch(err  => console.log(err));
   },[])
    return (
      <div className='body-doc'>
        <div className="slide-container">
    <div className="slide-content">
      {Doctors.reults.map((doc) => (
        <div key={doc.id} className="card-Doc">
        <div className="image-content">
          <span className="overlay"></span>
          <div className="card-image">
            <img src={doc.imageUrl ?API_URL+doc.imageUrl:"/blank-profile-picture-973460_1920.png"} className="card-img" alt="Dr. Henry Murphy"/>
          </div>
        </div>
        <div className="card-content">
          <h2 className="name">{doc.fullName}</h2>
          <p className="description">{doc.facultyGraduation}</p>
          <button className="button" onClick={()=>openModel(doc.id)}>View Appointment</button>
        </div>
      </div>
      ))}

    </div>
      {isLoading && <TextSpinner/>}
  </div>
  {isOpen && (<div >
    <div className="blur-background" id="blurBackground" ></div>
  <div className="modal" id="appointmentModal">
    <div className="modal-content">
      <span className="close-button" onClick={closeModel}>&times;</span>
      <div className="modal-image ">
        <img id="modalImage" src={Data[0].imageUrl ?API_URL+Data[0].imageUrl:"/blank-profile-picture-973460_1920.png"} alt="Doctor" />
      </div>
      <h2 id="modalName" className="modal-name">{Data[0].fullName}</h2>
      <div className='space-y-2 ' >
     {Sechdule.results.map(r => (
       <div className='flex items-center space-x-3' key={r.sId} style={{ color: selected === `${r.sId}` ? "green" : "black" }}>
       <input type="radio" name="options"  value={`${r.sId}`}  onChange={()=> setSelected(`${r.sId}`)} />
       <label htmlFor="test">{r.day}</label>
       <p >{formatDate(getNextDateForDay(r.day))}</p>
       <p >{timeMap(r.shift)}</p>
       </div>
     ))}
      </div>
      <button className="button modal-button" onClick={BookNow}>Book Now</button>
    </div>
  </div>
  </div>)}
  <Toaster/>
        </div>
    )
}

export default Doctors
