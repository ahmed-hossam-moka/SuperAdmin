// import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
// import { SuperAdmin } from "../Modules/SuperAdmin";
// import App from "../App";
// import Loginn from "../Shared/Auth/Login";
// import EliteCare from "../Modules/Client/Home/Home";
// import PageNotFound from "../Components/Errors/PageNotFound";
// import UserProfile from "../Modules/Client/Profile";
// import AuthRoutes from "../Middleware/AuthRoutes";
// import ScrollToTop from "../Components/Scroller";
// import Guard from "../Middleware/UserGuard";
// import Guest from "../Middleware/Guest";
// import ResponsiveChatApp from "../Chat/Chat";
// import Doctors from "../Modules/Client/Doctors";
// import MedicalHistory from "../Modules/Client/History";

// export const routes =createBrowserRouter(createRoutesFromElements(
//     <>
//     <Route path="/"  element={<Guard><App/></Guard>}>

//     <Route index element={<SuperAdmin />} />

//         {/* <Route index element={
//         <Guest to={"/login"}>
//             <EliteCare />
//         </Guest>}/> */}
//     <Route path={"profile/:id"} element = {<UserProfile/>}></Route>
//     <Route path={"Doctors/:id"} element = {<ScrollToTop ><Doctors/></ScrollToTop>}></Route>
//     {/* <Route path={"clinics"} element = {<Clinics/>}></Route> */}
//     <Route path={"Chats"} element = {<ResponsiveChatApp/>}></Route>
//     <Route path={"History"} element = {<MedicalHistory/>}></Route>
//     </Route>
//     <Route path="/login" element={<AuthRoutes to={'/'}>
//         <Loginn/>
//     </AuthRoutes>}/>
//     <Route path="*" element={<PageNotFound/>}></Route>
//     </>
// ))









import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import { SuperAdmin } from "../Modules/SuperAdmin"; // Adjust if it's a default export

export const routes = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<SuperAdmin />} />
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </>
  )
);
