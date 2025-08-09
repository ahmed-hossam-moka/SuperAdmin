// import React from 'react';

// const ProfileCard = ({user}) => {
//     return (
//         <div className="profile-container">
//       <div className="profile-card">
//         <div className="profile-left">
//           <div className="brand">User Profile</div>
//           <img
//             src={user.results.imageUrl? user.results.imageUrl:"/blank-profile-picture-973460_1920.png"}
//             alt="Profile"
//             className="profile-img"
//           />
//           { !user.results.imageUrl && <button className="add-info-btn mt-2" onClick={openImage}>+</button>}
//         </div>
//         <div className="profile-right">
//           <div className="user-info">
//             <h1 className="user-name">{user.results.fullName}</h1>
//             <p className="user-role">Patitent</p>
//             <p className="user-location">Cairo, Egypt</p>
//           </div>
//           <div className="tabs-pro">
//             <button className="tab active-pro">About</button>
//           </div>
//           <div className="contact-info">
//             <div className="contact-details">
//               <div className=' flex [@media_(width<=768px)]:justify-center'>
//                 <p className="label">Phone:</p>
//                 <a href="tel:+11234567890" className="info">{user.results.phoneNumber}</a>
//               </div>
//               <div className='Address-div flex'>
//                 <p className="label">Address:</p>
//                 {!user.results.address ? <button class="add-info-btn" onClick={openAddress}>+</button>:<p className='info'>{user.results.address}</p>}
//               </div>
//               <div className='Email-div flex'>
//                 <p className="label">E-mail:</p>
//                 <a href="mailto:hello@jeremyrose.com" className="info">{user.results.email}</a>
//               </div>
//               <div className=' [@media_(width<=768px)]:justify-center flex'>
//                 <p className="label">Blood Type:</p>
//                 {user.results.bloodType ?<p className='info'>{user.results.bloodType}</p> : <button className="add-info-btn" onClick={openBloodType}>+</button>}
//               </div>
//             </div>
//             <div className="basic-info">
//             <div className=' [@media_(width<=768px)]:justify-center flex'>
//                 <p className="label">Birthdate:</p>
//                 {!user.results.birthDate ? <button class="add-info-btn" onClick={openBirthdate}>+</button>:<p className='info'>{user.results.birthDate}</p>}
//               </div>
//             <div className=' [@media_(width<=768px)]:justify-center flex'>
//                 <p className="label">Age:</p>
//                 {!user.results.birthDate ? null:<p className='info'>{calculateAge(user.results.birthDate)}</p>}
//               </div>
//             <div className=' [@media_(width<=768px)]:justify-center flex'>
//                 <p className="label">Gender:</p>
//                 {user.results.gender ? (user.results.gender === 1 ? <p className='info'>Male</p> : <p className='info'>Female</p>): <button class="add-info-btn" onClick={openGender}>+</button>}
               
//               </div>
//             </div>
            
//           </div> 
//         </div>
//       </div>
//     </div>
//     );
// };

// export default ProfileCard;