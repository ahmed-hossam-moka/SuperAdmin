import React, { useEffect, useState } from 'react';
import './index.css';
import Model from '../../../Components/Model/Model';
import axios from 'axios';
import Decode_Token from '../../../utils/index';
import { Toaster } from 'react-hot-toast';
import Input from '../../../Components/Input/Input';
import Button from '../../../Components/Button';
import { Add_Address, Add_Birthdate, Add_BloodType, Add_Gender, Add_Photo } from './Logic';
import { API_URL } from '../../../Constants';

const UserProfile = () => {
    const UserData=Decode_Token()
    const[OpenModelId,setOpenModelId]=useState(null);
    const [userId, setUserId] = useState(1);
    const [user,setUser]=useState({
      results: {},
      err:null
    });
    useEffect(()=>{
    axios
    .get(`http://localhost:5177/api/User/${UserData.sub}`)
    .then((res) => {
      setUser({...user,results:res.data.data})
    }).catch((err) =>{
      console.log(err);
      
    })
    },[userId])
    const openModal = (id) => {
        setOpenModelId(id);
      };
      
      const closeModal = () => {
        setOpenModelId(null);
      };
    const [errors, setErrors] = useState({});
    const hasErrors = Object.values(errors).some((error) => error);
    const [formData, setFormData] = useState({
        Address: "",
        Birthdate: "",
        BloodType:"",
        Gender:"",
        Image:null,
      });
      const handleChange = (e) => {
        const { name, value, files, type } = e.target;
        const fieldValue = type === "file" ? files[0] : value;
      
        validateField(name, fieldValue);
      
        setFormData((prev) => ({
          ...prev,
          [name]: fieldValue,
        }));
      };
      const calculateAge = (birthdateStr) => {
        const today = new Date();
        const birthdate = new Date(birthdateStr);
      
        let age = today.getFullYear() - birthdate.getFullYear();
        const monthDiff = today.getMonth() - birthdate.getMonth();
        const dayDiff = today.getDate() - birthdate.getDate();
        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
          age--;
        }
      
        return age;
      };
      
      const validateField = (name, value) => {
        let error = "";
        if (!value) {
          error = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
         }
        setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
        console.log(errors);
        
        
      };
  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-left">
          <div className="brand">User Profile</div>
          <img
            src={user.results.imageUrl?API_URL+'/'+user.results.imageUrl:"/blank-profile-picture-973460_1920.png"}
            alt="Profile"
            className="profile-img"
          />
          { !user.results.imageUrl && <button className="add-info-btn mt-2" onClick={()=>openModal(1)}>+</button>}
        </div>
        <Model isOpen={OpenModelId === 1} closeModel={closeModal} title={"Add Image Url"}>
                <form className='space-y-2' onSubmit={(e)=> Add_Photo(e,formData.Image,setUserId,userId,closeModal)}>
                <Input type="file" name="Image" onChange={handleChange}  required/>
                  <div className='flex items-center space-x-4'>
                  </div>
                  <div className='flex items-center space-x-3'>
                  <Button type={"Add"} hasErrors={hasErrors}>Add</Button>
                  <Button type={"Cancel"} onClick={closeModal}>Cancel</Button>
              </div>
                </form>
        </Model>
        <div className="profile-right">
          <div className="user-info">
            <h1 className="user-name">{user.results.fullName}</h1>
            <p className="user-role">Patitent</p>
            <p className="user-location">Cairo, Egypt</p>
          </div>
          <div className="tabs-pro">
            <button className="tab active-pro">About</button>
          </div>
          <div className="contact-info">
              <Model isOpen={OpenModelId === 2} closeModel={closeModal} title={"Add Address"}>
                <form className='space-y-5' onSubmit={(e)=>Add_Address(e,setFormData,setUserId,closeModal,userId,formData.Address)}>
                  <Input name='Address' value={formData.Address}
                   onChange={handleChange} type="text" placeholder='Enter the address'/>
                  {errors.Address && <p className="text-red-500 text-sm  text-left">{errors.Address}</p>}
                  <div className='flex items-center space-x-3'>
                  <Button type={"Add"} hasErrors={hasErrors}>Add</Button>
                  <Button type={"Cancel"} onClick={closeModal}>Cancel</Button>
              </div>
                </form>
              </Model>
              <Model isOpen={OpenModelId === 3} closeModel={closeModal} title={"Add Birthdate"}>
                <form className='space-y-5' onSubmit={(e)=>Add_Birthdate(e,formData.Birthdate,setUserId,userId,closeModal)}>
                  <Input name='Birthdate' value={formData.Birthdate} 
                  onChange={handleChange} required type="date" placeholder='Enter the Birthdate' />
                  <div className='flex items-center space-x-3'>
                  <Button type={"Add"} hasErrors={hasErrors}>Add</Button>
                  <Button type={"Cancel"} onClick={closeModal}>Cancel</Button>
              </div>
                </form>
              </Model>
              <Model isOpen={OpenModelId === 4} closeModel={closeModal} title={"Add Blood Type"}>
                <form className='space-y-5' onSubmit={(e)=>Add_BloodType(e,formData.BloodType,setErrors,setUserId,userId,closeModal)}>
                  <Input type="text" name='BloodType' value={formData.BloodType}
                  onChange={handleChange} placeholder='Enter the Blood Type' />
                  {errors.BloodType && <p className="text-red-500 text-sm  text-left">{errors.BloodType}</p>}
                  <div className='flex items-center space-x-3'>
                  <Button type={"Add"} hasErrors={hasErrors}>Add</Button>
                  <Button type={"Cancel"} onClick={closeModal}>Cancel</Button>
              </div>
                </form>
              </Model>
              <Model isOpen={OpenModelId === 5} closeModel={closeModal} title={"Add Gender"}>
                <form className='space-y-5' onSubmit={(e)=>Add_Gender(e,formData.Gender,setErrors,setUserId,userId,closeModal)}>
                  <Input name='Gender' value={formData.Gender}
                  onChange={handleChange} type="text" placeholder='Enter the Gender' />
                  {errors.Gender && <p className="text-red-500 text-sm  text-left">{errors.Gender}</p>}
                  <div className='flex items-center space-x-3'>
                  <Button type={"Add"} hasErrors={hasErrors}>Add</Button>
                  <Button type={"Cancel"} onClick={closeModal}>Cancel</Button>
              </div>
                </form>
              </Model>
            <div className="contact-details">
              <div className=' flex [@media_(width<=768px)]:justify-center'>
                <p className="label">Phone:</p>
                <a href="tel:+11234567890" className="info">{user.results.phoneNumber}</a>
              </div>

              <div className='Address-div flex'>
                <p className="label">Address:</p>
                {!user.results.address ? <button className="add-info-btn" onClick={()=>openModal(2)}>+</button>:<p className='info'>{user.results.address}</p>}
              </div>

              <div className='Email-div flex'>
                <p className="label">E-mail:</p>
                <a href="mailto:hello@jeremyrose.com" className="info">{user.results.email}</a>
              </div>

              <div className=' [@media_(width<=768px)]:justify-center flex'>
                <p className="label">Blood Type:</p>
                {user.results.bloodType ?<p className='info'>{user.results.bloodType}</p> : <button className="add-info-btn" onClick={()=>openModal(4)}>+</button>}
              </div>
            </div>
            <div className="basic-info">
            <div className=' [@media_(width<=768px)]:justify-center flex'>
                <p className="label">Birthdate:</p>
                {!user.results.birthDate ? <button className="add-info-btn" onClick={()=>openModal(3)}>+</button>:<p className='info'>{user.results.birthDate}</p>}
              </div>
            <div className=' [@media_(width<=768px)]:justify-center flex'>
                <p className="label">Age:</p>
                {!user.results.birthDate ? null:<p className='info'>{calculateAge(user.results.birthDate)}</p>}
              </div>
            <div className=' [@media_(width<=768px)]:justify-center flex'>
                <p className="label">Gender:</p>
                {user.results.gender ? (user.results.gender === 1 ? <p className='info'>Male</p> : <p className='info'>Female</p>): <button className="add-info-btn" onClick={()=>openModal(5)}>+</button>}
               
              </div>
            </div>
            
          </div> 
        </div>
      </div>
      <Toaster/>
    </div>
  );
};

export default UserProfile;
