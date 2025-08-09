import toast from "react-hot-toast";
import Decode_Token from "../../../utils";
import axios from "axios";
const defualtObject={
    Address: "",
    Birthdate: "",
    BloodType:"",
    Gender:"",
    Image:"",
  }
  const UserData=Decode_Token();
export const Add_Address = async(e,setFormData,setUserId,closeModal,userId,Address) => {
    e.preventDefault();
   try {
    await axios.put("http://localhost:5177/api/User/UpdateAddress",{
      id:UserData.sub,
      address:Address
    })
    setFormData(defualtObject)
    setUserId(userId+1)
    closeModal()
    toast.success("Your Address has been set sucessfully",{
      position:"top-center",
      style:{backgroundColor:'green', color:'white'},
      duration:4000
    })
   } catch (error) {
    toast.error(error.response.data.errors[0].errors,{
        position:"top-center",
        style:{backgroundColor:'red', color:'white'},
        duration:4000
      })
    
   }
  }
export  const Add_Birthdate = async(e,Birthdate,setUserId,userId,closeModal) => {
    e.preventDefault();
   try {
    const res=await axios.put("http://localhost:5177/api/User/UpdateBirthDate",{
      id:UserData.sub,
      birthDate:Birthdate
    })
    setUserId(userId+1)
    console.log(res);
    toast.success("Your Birthdate has been set sucessfully",{
      position:"top-center",
      style:{backgroundColor:'green', color:'white'},
      duration:4000
    })
   } catch (error) {
    toast.error(error.response.data.data,{
        position:"top-center",
        style:{backgroundColor:'red', color:'white'},
        duration:4000
      })
    
   }
   closeModal()
  }
export  const Add_Photo = async(e,Image,setUserId,userId,closeModal) => {
    e.preventDefault();
    const form=new FormData();
    form.append("Id",UserData.sub);
    form.append("ImageUrl",Image);
   try {
    const res=await axios.put("http://localhost:5177/api/User/UpdateImageUrl",form,{
        headers:{
            "Content-Type": "multipart/form-data",
        }
    })
    setUserId(userId+1)
    console.log(res);
    toast.success("Your photo has been uploaded sucessfully",{
      position:"top-center",
      style:{backgroundColor:'green', color:'white'},
      duration:4000
    })
   } catch (error) {
    console.log(error);
    toast.error("sorry can't upload this photo",{
      position:"top-center",
      style:{backgroundColor:'red', color:'white'},
      duration:4000
    })
   }
   closeModal()
  }
  const isValidBloodType = (input) => {
    const validTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    return validTypes.includes(input.toUpperCase());
  };
export const Add_BloodType = async(e,BloodType,setErrors,setUserId,userId,closeModal) => {
    e.preventDefault();
    if(!isValidBloodType(BloodType)) {
      setErrors({BloodType: "Enter a valid Blood Type"});
    }
    else{
      try {
       const res=await axios.put("http://localhost:5177/api/User/UpadteBloodType",{
         id:UserData.sub,
         bloodType:BloodType.toUpperCase()
       })
       setUserId(userId+1)
       console.log(res);
       toast.success("Your Blood Type has been set sucessfully",{
        position:"top-center",
        style:{backgroundColor:'green', color:'white'},
        duration:4000
      })
      } catch (error) {
       console.log(error);
       
      }
      closeModal()
     }
    }
 const validateGender = (input) => {
        const value = input.trim().toLowerCase();
        return value === "male" || value === "female";
      };
export const Add_Gender = async(e,Gender,setErrors,setUserId,userId,closeModal) => {
        
        e.preventDefault();
        if(!validateGender(Gender)) {
          setErrors({Gender: "Please enter gender Male or Female"});
          
        }
        else{
          
          if(Gender.trim().toLowerCase() === "male") {
            Gender = 1;
          }else if(Gender.trim().toLowerCase() === "female"){
           Gender = 2;
          }
            try {
             const res=await axios.put("http://localhost:5177/api/User/UpdateGender",{
               id:UserData.sub,
               gender:Gender
             })
             setUserId(userId+1)
             console.log(res);
             toast.success("Your gender has been set sucessfully",{
              position:"top-center",
              style:{backgroundColor:'green', color:'white'},
              duration:4000
            })
            } catch (error) {
             console.log(error);
            }
            closeModal()
        }
    }