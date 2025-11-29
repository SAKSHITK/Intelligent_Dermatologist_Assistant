import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './scene/Users/login';
import Signup from './scene/Users/signup';
import DoctorLogin from './Doctors/Login/doctor-login';
import DoctorList from './Doctors/Doctorlist/doctor_list';
import DoctorProfile from './Doctors/Doctor_Profile/doctor_profile';
import ChatHistory from './scene/Chat_History/Index';
import DoctorChatHistory from './Doctors/Doctor_chat_history/doctor-interface';
import Home from './scene/Home/Index';
import FirstPage from './scene/First_Page/Index';
import DoctorSignup from './Doctors/Login/signup';
import ChatPage from './scene/Chats/Index';
import VideoCallPage from './scene/VideoCall/Index';
import ChatBot from './scene/ChatBot/Index';
import Cart from './scene/cart/Index';
import About from './scene/about/About';
import Contact from './scene/Contact/Contact';
import Appoitment from './scene/appoitment/Index';
import AppoitmentHistory from './scene/AppoimentHistory/Index';
import AllPatient from './Doctors/AllPatient/Index';
import Rooms from './scene/videoRooms/Index';

// ✅ Removed duplicate import for Doctorlist

function App() {
  return (
    <Router>
      {/* ✅ If you have a Navbar, it should be here inside Router */}
      {/* <Navbar /> */}

      <Routes>
        <Route path="/" element={<FirstPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/doctor-signup" element={<DoctorSignup />} />
        <Route path="/doctor-login" element={<DoctorLogin />} />
        <Route path="/doctors" element={<DoctorList />} />
        <Route path="/doctor-profile" element={<DoctorProfile />} />
        <Route path="/chat/:Id" element={<ChatPage />} />
        <Route path="/chat-bot" element={<ChatBot />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/home/medicines" element={<Cart />} />
        <Route path="/chats" element={<ChatHistory />} />
        <Route path="/video-call" element={<VideoCallPage />} />
        <Route path="/doctor-interface" element={<DoctorChatHistory />} />
        
        {/* ✅ Appointments route now correctly opens DoctorList */}
        <Route path="/appointments" element={<DoctorList />} />
        
        <Route path="/appointment/:doctorID" element={<Appoitment />} />
        <Route path="/home/doctors" element={<AppoitmentHistory />} />
        <Route path="/all-patient" element={<AllPatient />} />
        <Route path="/room/:roomId" element={<Rooms />} />
      </Routes>
    </Router>
  );
}

export default App;
