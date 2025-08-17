import { Link } from 'react-router-dom';
import '../styles/navbar.css'; 
import { useEffect } from 'react';
import { useAuth } from '../context/authContext';


const Navbar = () => {
  const {token, setToken} = useAuth();

  const handleLogOut = () =>{
    localStorage.removeItem("token")
    setToken(null)
  }

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);
  }, [token]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Job Opportunities', href: '/jobs' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Event Schedule', href: '/events' },
    { name: 'Profile', href: '/profile' },
  ];

  return (
    <nav className="navbar">
        <div className="navbar-container">

            <div className="navbar-header">

                <div className='first-section'>
                    <div className="logo">
                        <Link to="/" className="logo-link">
                        <img 
                            src="/images/Logo-CareerNestNav.svg" 
                            alt="CareerNest Logo" 
                            className="logo-img"
                        />
                        </Link>
                    </div>

                    <div className="desktop-nav">
                        <div className="nav-links">
                        {navLinks.map((link) => (
                            <Link
                            key={link.name}
                            to={link.href}
                            className="nav-link"
                            >
                            {link.name}
                            </Link>
                        ))}
                        </div>
                    </div>
                </div>

                <div className='second-section'>  
                    {
                        token ? (
                            <div className='log-out-button-wrapper'>
                                <button className='logout-button' onClick={handleLogOut}>
                                    Log Out
                                </button>
                            </div>
                        ):(
                            <div className="auth-buttons">
                                <Link to="/auth">
                                <button className="signup-button" >
                                    Sign In / Sign Up
                                </button>
                                </Link>
                            </div>
                        )
                    }                    
                </div>
            </div>
        </div>
    </nav>
  );
};

export default Navbar;
