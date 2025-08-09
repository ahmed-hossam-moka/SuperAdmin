import React, { useEffect, useState } from "react";
import "aos/dist/aos.css";
import AOS from "aos";
import "./Home.css"; // Adjust path based on your folder structure
import axios from "axios";
import { useLocation, useNavigate } from "react-router";
import { API_URL, BASE_URL } from "../../../Constants";
import toast, { Toaster } from "react-hot-toast";

const EliteCare = () => {
  const [Departments, setDepartments] = useState({
    results:[],
    err:null
  })
  const [Team,setTeam]=useState({
    results:[],
    err:null
  })

  useEffect(() => {
    axios.get(`${BASE_URL}/Admin`)
    .then((res) => {
      setTeam({...Team,results:res.data.data})
    }).catch(err =>{console.log(err);
    })
  },[])
  const navigate=useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  useEffect(()=>{
    axios.get(`${BASE_URL}/Department`)
    .then(res=>{
      setDepartments({...Departments,results:res.data.data})
    }).catch(err => {console.log(err);
    })
  },[])

  const DepartmentDetails=async(id) => {
    const found = await axios
    .get(`http://localhost:5177/api/Doctor/by-department/${id}`)
    .then((res) => {
      return res
    }).catch(err  => {
      console.log(err)
      return false;
    });
    if(found){
      navigate(`/Doctors/${id}`)
    }
    else{
      toast.error("No avaliable doctors at this department yest",{
        position:"top-center",
        style:{backgroundColor:'red', color:'white'},
        duration:2500
      })
    }
  }
  const ReadMore=() => {
    navigate("/#about")
  }
  const BookNow=() => {
    navigate("/#Clinics")
  }

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <div className="body">
<header className="hero" id="home" style={{background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("/hands-unrecognizable-female-doctor-writing-form-typing-laptop-keyboard.jpg") center/cover no-repeat`,
    backgroundColor: "red",
    color: "white",
    textAlign: "center",
    padding: "150px 20px"}}>
    <h1 className="font-bold text-[2rem]" data-aos="fade-up">We Have the Best Medicare Plan Options for You</h1> 
    <button className="hana" data-aos="fade-down" onClick={ReadMore}>Read More</button>
    <button data-aos="fade-down" className="outline-btn outline-1 " onClick={BookNow}>Book Now</button> 
</header>
<section className="section services" id="service">
    <h2 className=" font-bold" data-aos="fade-right">Our Services</h2>
    <p className="sub-heading" data-aos="fade-right">
      Transforming Healthcare Management with Seamless Integration, Empowering Providers, and Enhancing Patient Care at Every Step.

      . </p>
    <div className="flex-row">
        <div className="card" data-aos="fade-up">
            <i className="fas
            fa-stethoscope"></i>
            <h4>Medical Checkup</h4>
            <p>Regular health checkups by experts</p> </div>
            <div className="card" data-aos="fade-up" data-aos-delay="100">
            <i className="fas fa-briefcase-medical"></i>
            <h4>Emergency Care</h4>
            <p>24/7 emergency support</p>
            </div>
            <div className="card" data-aos="fade-up" data-aos-delay="200"> <i className="fas fa-heartbeat"></i>
            <h4>Cardiology</h4>
            <p>Advanced heart care unit</p>
            </div>
            <div className="card" data-aos=" fade-up" data-aos-delay="200"> 
            <i className="fa-solid fa-truck-medical"></i>
            <h4>Qualified Doctor</h4>
            <p>Advanced heart care unit</p></div>
      </div>
</section>
<section className="section why-choose-us" id="about">
  <h2 className="font-bold" data-aos="fade-up">Why Choose Us ?</h2>
  <p data-aos="fade-up" className="sub-heading">
    Choose us for simple, reliable, and effective healthcare management solutions that improve care and operations
  </p>
  <div className="content-wrapper">
    <div className="features left-features">
      <div className="feature" data-aos="fade-right">
        <div className="feature-icon">
          <i className="fas fa-pills"></i>
        </div>
        <div className="feature-text">
          <h3>Medicine</h3>
          <p>Our pharmacy provides the highly effective sort of treatment to our patients</p>
        </div>
      </div>
      <div className="feature" data-aos="fade-right">
        <div className="feature-icon">
          <i className="fas fa-headset"></i>
        </div>
        <div className="feature-text">
          <h3>Customer Service</h3>
          <p>Professional healthcare management solutions with excellent care</p>
        </div>
      </div>
    </div>
    <div className="center-image" data-aos="fade-up">
      <img src="images/center.png" alt="Doctor"/>
    </div>
    <div className="features right-features">
      <div className="feature" data-aos="fade-left">
        <div className="feature-icon">
          <i className="fas fa-user-md"></i>
        </div>
        <div className="feature-text">
          <h3>Staff</h3>
          <p>Experienced and dedicated medical professionals committed to care</p>
        </div>
      </div>

      <div className="feature" data-aos="fade-left">
        <div className="feature-icon">
          <i className="fas fa-ambulance"></i>
        </div>
        <div className="feature-text">
          <h3>Transportation</h3>
          <p>24/7 emergency medical transportation services with full care</p>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="counter-section">
  <div className="flex-row flex-counter">
    <div data-aos="fade-up">
      <i className="fas fa-briefcase-medical counterIcon"></i>
      <div className="counter" data-target="150">0</div>
      <p>Doctors</p>
    </div>
    
    <div data-aos="fade-up" data-aos-dealy="100">
      <i className="fa-solid fa-person counterIcon"></i>
      <div className="counter" data-target="500">0</div>
      <p>Patients Daily</p>
    </div>
    
    <div data-aos="fade-up" data-aos-dealy="200">
      <i className="fa-solid fa-building counterIcon"></i>
      <div className="counter" data-target="100">0</div>
      <p>Departments</p>
    </div>
    
    <div data-aos="fade-up" data-aos-dealy="300">
      <i className="fas fa-heartbeat counterIcon"></i>
      <div className="counter" data-target="3000">0</div>
      <p>Happy Patients</p>
    </div>
  </div>
</section>
<section className="section section-flex" id="blog">
  <div className="left-column" data-aos="fade-right">
    <h2 className="font-bold">How we works</h2>
    <p>We believe in a patient-centered approach built on trust, compassion, and efficiency. From the moment you arrive, our expert team ensures that every step of your healthcare journey is smooth, transparent, and tailored to your needs</p>

    <div className="articles">
      <div className="article">
        <img src="images/surgeons-performing-operation-operation-room_1170-2224.jpg" alt="tets"/>
        <h3>Dedicated to Patient Care</h3>
        <p>With years of experience and a heart for healing, our doctors offer personalized medical care, guiding each patient with empathy and expertise toward better health</p>
      </div>

      <div className="article">
        <img src="images/medium-shot-nurse-doctor-checking-patient.jpg" alt="test"/>
        <h3>Compassionate Care in Action</h3>
        <p>Experience how our patient-first approach transforms everyday healthcare into a journey of trust, innovation, and compassion.</p>
      </div>
    </div>
    <a href="#home" className="read-more-btn">READ MORE</a>
  </div>

  <div className="right-column" data-aos="fade-left">
    <h2 className="font-bold">Our services</h2>
    <p>At EliteCare, we offer a wide range of medical services tailored to meet the needs of every patient. From heart care to specialized treatments, our dedicated professionals are here to help you live healthier</p>
    
    <div className="creative-services">
      <div className="service-item active">
        <div className="service-icon">
          <i className="fa-solid fa-play"></i>
          Heart Treatment
        </div>
        <div className="service-content">
          <p>Advanced cardiology care and monitoring with state-of-the-art facilities</p>
        </div>
      </div>

      <div className="service-item">
        <div className="service-icon">
          <i className="fa-solid fa-play"></i>
          Dental Care
        </div>
        <div className="service-content">
          <p>Comprehensive oral health services for all ages with expert dentists</p>
        </div>
      </div>

      <div className="service-item">
        <div className="service-icon">
          <i className="fa-solid fa-play"></i>
          Orthopedics
        </div>
        <div className="service-content">
          <p>Specialized care for bones, joints, and muscles with advanced treatment options</p>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="clinics-section" id="Clinics">
  <h2 className="font-bold">Our Clinics</h2>
  <p>Explore our modern facilities and dedicated medical services through our clinics.</p>
  
  <div className="clinics-grid cursor-pointer">
    {Departments.results.map(dept  =>(
    <div key={dept.id} className="clinics-item" data-aos="fade-up" onClick={()=>DepartmentDetails(dept.id)}>
      <img src={`${API_URL}`+`${dept.imageUrl}`} alt={dept.name} />
      <div className="clinics-overlay">
        <h3>{dept.name}</h3>
        <p>{dept.desc}</p>
      </div>
    </div>
    ))}
</div>
</section>
<section className="doctors-section" id="team">
  <h2 className="font-bold">Our Team</h2>
  <p className="sub-heading">Our dedicated doctors provide expert, compassionate care across a range of specialties to keep you healthy and supported</p>
  
  <div className="doctors-grid">
    {Team.results.map(member =>(
    <div key={member.id} className="doctor-card" data-aos="fade-up">
      <div className="doctor-image">
        <img src={member.imageUrl?`${API_URL}`+`${member.imageUrl}`:"/blank-profile-picture-973460_1920.png"} alt="Doctor"/>
      </div>
      <div className="doctor-info-home">
        <h3>{member.fullName}</h3>
        <p >{member.deptName? `Admin of ${member.deptName}` :null}</p>
      </div>
    </div>
    ))}
  </div>
</section>
<button id="backToTop">
  <i className="fa-solid fa-arrow-up"></i>
</button>
<Toaster/>
    </div>
);
}
export default EliteCare;
