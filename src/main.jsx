import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './Components/Navbar/Navbar.jsx';
import Brand from './Components/Navbar/Brand.jsx';
import Service from './Components/Navbar/Service.jsx';
import Working from './Components/Navbar/Working.jsx';
import Team from './Components/Navbar/Team.jsx';
import Testimonial from './Components/Navbar/Testimonial.jsx';
import Contact from './Components/Navbar/Contact.jsx';
import Footer from './Components/Navbar/Footer.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <Brand/>
    <Service/>
    <Working/>
    <Team/>
    <Testimonial/>
    <Contact/>
    <Footer/>
    </StrictMode>
    
  )
