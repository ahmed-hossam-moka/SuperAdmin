import axios from 'axios';
import React, {  useEffect, useState } from 'react'
import { FaCalendarAlt, FaTimes } from 'react-icons/fa';
import { getAuth } from '../../../helper/index';
import Decode_Token from '../../../utils/index';
import Model from '../../../Components/Model/Model';
import toast, { Toaster } from 'react-hot-toast';
import Medicine from '../../../Components/Medicine_Preview';
import TextSpinner from '../../../Components/Spinner/Spinner';
import "./index.css"
function MedicalHistory() {
    const token=getAuth();
    const [med,setMed]=useState("");
    const [isLoading,setLoading]=useState(true);
    const [renderMedicine,setRenderMedicine] = useState(false)
  const userData=Decode_Token(token);
  const [AppId,setAppId]=useState(0);
  const [pageState,setPageState]=useState(0);
  const[id,setId]=useState(0);
  const [isOpen,setIsOpen] = useState(false);
  const [Data,setData]=useState({
    results: [],
    err: null,
  });
      const [Sechdule , setSchdule]=useState({
          results:[],
          err:null
        })
  const [selected,setSelected]=useState('');
  const [isOpenRe,setIsOpenRe] = useState(false);
  const [Allappointments,setAllapointments]=useState({
    results: [],
    err:null
  });
  const getScheduleById=async(id) => {
    try {
      const res=await axios.get(`http://localhost:5177/api/Clinic/DoctorSchedule${id}`)
      setSchdule({...Sechdule,results:res.data})
      console.log(res.data);
    } catch (err) {
      console.log(err);
      
    }
  }
  useEffect(() => {
    axios.get(`http://localhost:5177/api/Appointment/GetPatientSchedules${userData.sub}`)
    .then(response => {
      console.log(response);
      setLoading(false)
      setAllapointments({...Allappointments,results:response.data});
      console.log(response.data);
    }).catch(err => {
      setLoading(false)
      console.log(err) 
    })
  },[pageState])

    const Cancel=async() => {
      try {
          const res=await axios.delete(`http://localhost:5177/api/Appointment/${id}`)
          console.log(res.data);
          setPageState(pageState+1)
          close()
          toast.success("Your Request for booking has been canceled successfully",{
            position:"top-center",
            style:{backgroundColor:'green', color:'white'},
            duration:4000
          })
      } catch (error) {
        console.log(error);
        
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

function formatDate(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}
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
    const close=()=>setIsOpen(false);
    const closeRe=()=>setIsOpenRe(false);
    const open=(id)=>{
      setIsOpen(true);
      console.log(id);
      setId(id);
    }
    const openRe=async(id,sid,appId)=>{
        const res=await axios.get(`http://localhost:5177/api/Doctor/${id}`)
        console.log(res.data.data);
        setSelected(sid)
        setData({...Data,results:res.data.data});
        setIsOpenRe(true)
        setAppId(appId)
        getScheduleById(id)
    }
    const ReSchdule=async() => {
      try {
        const res=await axios.put("http://localhost:5177/api/Appointment/ReSchedule",{
          "psId": AppId,
          "pId": userData.sub ,
          "sId": selected
        })
        setPageState(pageState+1)
        closeRe()
        toast.success("Your Request for Reschdeule the bookinhg has been sent to the admin successfully",{
          position:"top-center",
          style:{backgroundColor:'green', color:'white'},
          duration:4000
        })
        console.log(res.data)
      } catch (error) {
        toast.error("You have already an appointment in this time",{
          position:"top-center",
          style:{backgroundColor:'red', color:'white'},
          duration:4000
        })
        console.log(error);
        
      }
    }
    const showMedicine=(med) => {
      setMed(med)
      setRenderMedicine(true)
    }
    const handleChildData=(state) => {
      console.log(state);
      
      setRenderMedicine(state)
    }
    Sechdule.results.sort((a, b) => {
      const aWordCount = a.day.length;
      const bWordCount = b.day.length;
      
      return   bWordCount -aWordCount; 
    });
  return (
    <div className="history-container">
      {isLoading && <TextSpinner/>}
        {renderMedicine && <Medicine isopen={renderMedicine} medicine={med} sendDataToParent={handleChildData}/>}
        <Model 
           title='Are you sure you want to cancel this appointment?'
           description='Canceling This Appointment will erase your Appointment permanently from the system'
           closeModel={close}
           isOpen={isOpen}
           >
            <div className='flex items-center space-x-5'>
              <button className='Delete p-2 rounded-md cursor-pointer w-full' onClick={Cancel}>Yes, cancel</button>
              <button className='bg-gray-400 hover:bg-gray-600 cursor-pointer p-2 rounded-md w-full text-white' type='button' onClick={close}>No, close</button>
              </div>
           </Model>
      <h1 className="page-title text-center">My Appointments</h1>
      
      <div className="white-container">
        <div className="table-container">
          <table className="appointments-table">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Day</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Allappointments.results.map((appointment) => (
                <tr key={appointment.id} className='text-center'>
                  <td data-label="Doctor">{appointment.dName}</td>
                  <td data-label="Day">{appointment.day}</td>
                  <td data-label="Date">{formatDate(getNextDateForDay(appointment.day))}</td>
                  <td data-label="Time">{timeMap(appointment.shift)}</td>
                  <td data-label="Status">
                  <span className={`status-badge status-${appointment.status}`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </span>
                </td>
                <td data-label="Actions">
                    <div className="action-buttons justify-center">
                      {appointment.status === 'Approved' ? (
                        <>
                        {appointment.medicine !== "NULL" ? (
                          <>
                          <button onClick={()=>showMedicine(appointment.medicine)} className='p-2 bg-blue-600 hover:bg-blue-500 cursor-pointer rounded-md text-white'>Show Medicine</button>
                          </>
                        ) : (
                            <>
                          <button
                            onClick={()=>open(appointment.id)}
                            className="action-button icon-cancel"
                            title="Cancel"
                          >
                            <FaTimes size={16} />
                          </button>
                          <button
                           onClick={()=>openRe(appointment.dId,appointment.sId,appointment.id)}
                            className="action-button icon-reschedule"
                            title="Reschedule"
                          >
                            <FaCalendarAlt size={16} />
                          </button>
                            </>
                        )}
                        </>
                      ):<p>--</p>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {isOpenRe && (<div >
    <div className="blur-background" id="blurBackground" ></div>
  <div className="modal" id="appointmentModal">
    <div className="modal-content">
      <span className="close-button" onClick={closeRe}>&times;</span>
      <div className="modal-image ">
        <img id="modalImage" src={Data.results.imageUrl ? Data.results.imageUrl:"/blank-profile-picture-973460_1920.png"} alt="Doctor" />
      </div>
      <h2 id="modalName" className="modal-name">{Data.results.fullName}</h2>
      <div className='space-y-2 ' >
     {Sechdule.results.map(r => (
       <div key={r.sId} className='flex items-center space-x-3'  style={{ color: String(selected) === `${String(r.sId)}` ? "green" : "black" }}>
       <input type="radio" name="options" checked={selected === r.sId}  value={r.sId}  onChange={()=>setSelected(r.sId)} />
       <label htmlFor="test" >{r.day}</label>
       <p >{formatDate(getNextDateForDay(r.day))}</p>
       <p >{timeMap(r.shift)}</p>
       </div>
     ))}
      </div>
      <button className="button modal-button" onClick={ReSchdule}>Reshcdeule</button>
    </div>
  </div>
  </div>)}
  <Toaster/>
    </div>
  );
}
export default MedicalHistory
