import { BrowserRouter,Route, Routes } from 'react-router-dom'; // Import BrowserRouter and Routes
import "./App.css"
import { AuthProvider } from './context/authContext';
import Home from './pages/home';
import Auth from './pages/auth';
import EventPage from './pages/eventPage';
import JobOpportunities from './pages/jobOpportunities'; 
import Navbar from './components/navbar';
import Footer from './components/footer';
import Profile from './pages/profile';
import ContactUs from './pages/contactUs';


function App() {
  return (
    <BrowserRouter> 
      <AuthProvider>  
        <Navbar/>
        <Routes> 
          <Route path="/" element={<Home/>} />
          <Route path="/auth" element={<Auth/>} />
          <Route path="/events" element={<EventPage/>} />
          <Route path='/jobs' element = {<JobOpportunities/>} />
          <Route path='/profile' element ={<Profile/>} />
          <Route path='/contact' element ={<ContactUs/>} />
        </Routes>
        <Footer/>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
