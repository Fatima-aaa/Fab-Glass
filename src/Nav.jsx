import { Dropdown } from 'react-bootstrap';
import Bluemenu from './Bluemenu';
import Formnew from './Formnew';
import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from "react-dom";
import qmark from './assets/qmark.png'
import fabLogo from './assets/fabglass.png'
import arrow from './assets/yellowbox.png'
import cart from './assets/cart.png'
import searchicon from './assets/searchicon.png'
import loyalty from './assets/loyalty.png'
import chatgptimg from './assets/chatgptimg.png'
import caller from './assets/caller.png'
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/nav.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';



import p1 from './assets/p1.png'
import p2 from './assets/p2.png'
import p3 from './assets/p3.png'
import p4 from './assets/p4.png'
import p5 from './assets/p5.png'
import p6 from './assets/p6.png'
import bathtubShowerDoors from './assets/bathtubShowerDoors.png'
import neoAngle from './assets/neoAngle.png'
import showerEnclosure from './assets/showerEnclosure.png'
import steamShowerDoor from './assets/steamShowerDoor.png'
import cornerShowerDoor from './assets/cornerShowerDoor.png'
import glassShowerDoor from './assets/glassShowerDoor.png'
import hardware from './assets/hardware.png'
import contactt from './assets/contactt.png'


function Nav({ toggleFormnew, userName }) {


  const [isOpen, setIsOpen] = useState(false); // State to manage dropdown visibility
  const dropdownRef = useRef(null); // Reference to the dropdown container

  // Toggle dropdown visibility
  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        event.target.id !== "bluTogl"
      ) {
        setIsOpen(false);
        setIsBluemenuVisible(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  // Prevent propagation for specific items
  const handleItemClick = (event) => {
    event.stopPropagation();
  };






  const [isBluemenuVisible, setIsBluemenuVisible] = useState(false);
  // Handle Bluemenu toggle
  const handleBluToglClick = (event) => {
    event.stopPropagation(); // Prevent event bubbling
    setIsBluemenuVisible((prev) => !prev);
  };

  
  return (
    <>
      <Container fluid>
        <Row>
            <Col md={7}></Col>
            <Col md={5}>
                <Row className="g-0">

                    <Col md={2}></Col>

                    <Col md={3} className="topright">
                    <a href="#" target="_blank">
                        <img 
                        src={loyalty} 
                        className="loyalty img-fluid" 
                        alt="loyalty logo" 
                        />
                    </a>
                    </Col>
                
                
                    <Col md={2} className="topright">
                    <a href="#" target="_blank">
                        <img 
                        src={qmark} 
                        className="qmark img-fluid" 
                        alt="qmark logo" 
                        />
                    </a>
                    </Col>
                
                
                    <Col md={4} className="topright">
                    <a href="#" target="_blank">
                        <img 
                        src={caller} 
                        className="caller img-fluid" 
                        alt="caller logo" 
                        />
                    </a>
                    </Col>
                
                </Row>
            </Col>
        </Row>
        <Row>
            <Col md={2}>
            <a href="#" target="_blank">
              <img 
                src={fabLogo} 
                className="fabLogo img-fluid" 
                alt="Fab logo" 
              />
            </a>
            </Col>
            <Col md={6}>
            <div className="searchbar">
            <Form.Control
                type="text"
                id="search"
                className="searchinput"
                placeholder='Search/Chat powered by AI...   Ask us anything'
            />
            <button className="srch-btn">
            <a href="#" target="_blank">
                <img 
                 src={chatgptimg} 
                 className="chatgptimg img-fluid" 
                 alt="chatgptimg logo" 
                />
            </a>
            </button>
            </div>
            <br/>
            <p className='chatgpt'>Powerd by ChatGPT</p>
            </Col>

            <Col md={2} className="dropdowndiv">
            <div className="dropdown top-user-dropdown">
                 <Dropdown>
                 <Dropdown.Toggle
                  variant="link"
                  className="signin-link dropdown-toggle"
                  id="dropdownMenuAccount"
                  style={{ textDecoration: "none", cursor: "pointer", color: 'black' }}
                  >
            <span className="user-greeting d-block"> {userName ? `Hello, ${userName}` : "Hello, Sign in"}</span>
            Account &amp; Lists
            </Dropdown.Toggle>

        
          <Dropdown.Menu className="dropdown-menu">
          
          <a
            className="btn btn-lg-extra btnorange"
            style={{ display: "block", textAlign: "center" }}
          >
            Sign In
          </a>

          
          <div className="text-center mt-2">
            <span style={{fontSize: '10px', fontWeight: '200'}}>New Customer? </span>
            <a
              className="register-link" id="registerbtn" onClick={toggleFormnew}
            >
              Register
            </a>
          </div>

          
          <div
            style={{
              borderTop: "1px solid #dad9d9",
              marginTop: "3px",
            }}
          ></div>

          
          <div className="text-center mt-2">
            <p style={{ fontSize: "12px", marginBottom: "5px" }}>
              Are you{" "}
              <b style={{ color: "#94221d", padding: "0" }} className="p-0">
                Pro?
              </b>
            </p>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-signup-pro btnyellow"
              id="signup-for-pro"
              name="signup-for-pro"
            >
              Sign Up for Pro
            </a>
          </div>

          
          <div
            style={{
              borderTop: "1px solid #dad9d9",
              marginTop: "12px",
            }}
            ></div>

          
            <Dropdown.Item href="#" className="signin-list">
            My Account
           </Dropdown.Item>
            <Dropdown.Item href="#" className="signin-list">
            My Cart
            </Dropdown.Item>
            <Dropdown.Item href="#" className="signin-list">
            Loyalty Rewards
            </Dropdown.Item>
            <Dropdown.Item href="#" className="signin-list">
            Help Center
            </Dropdown.Item>
            <Dropdown.Item href="#" className="signin-list">
            Terms &amp; Conditions
           </Dropdown.Item>
           <Dropdown.Item href="#" className="signin-list">
            Checkout
            </Dropdown.Item>
            <Dropdown.Item href="#" className="signin-list">
            Log In
           </Dropdown.Item>
           </Dropdown.Menu>
           </Dropdown>
           </div>
           </Col>
            <Col md={1}>
            <a href="#" target="_blank" className="returns">
              <p className="returnp"> Returns </p><br/>
              <p className="returnp2">& Order Status</p>
            </a>
            </Col>
            <Col md={1}>
            <a href="#" target="_blank">
              <img 
                src={cart} 
                className="cart img-fluid" 
                alt="Cart logo" 
              />
            </a>
            </Col>
        </Row>
        <div className="bluenav">
        <Row >
        <Col md={2}>
      <div className="yellowbox">
      <div ref={dropdownRef}>
        <Dropdown className="d-flex" style={{ marginTop: '15px',}} show={isOpen} onToggle={toggleDropdown}>
          <Dropdown.Toggle variant="primary" className="w-100 listbluebtn" onClick={toggleDropdown}>
            Shop By Category
            <img
            src={arrow}
            className="arrow img-fluid"
            alt="arrow logo"
            style={{height: '20px'}}
          />
          </Dropdown.Toggle>
          
          <Dropdown.Menu className="w-100 listblue">
          <Dropdown.Item style={{color: 'white', background: 'transparent', fontSize: '14px', fontWeight: 500}} id="listsrch" onClick={handleItemClick}>
          <input
          type="text"
          placeholder="Search Menu"
          style={{
          backgroundColor: 'white',
          color: 'black',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '14px',
          width: '100%',
          outline: 'none',
          boxSizing: 'border-box',
          }}
          className="custom-input"
          />
          </Dropdown.Item>
              <Dropdown.Item style={{color: 'white', background: 'transparent', paddingBottom: '10px', fontSize: '15px', fontWeight: 500}} id="bluTogl" onClick={handleBluToglClick}>Shower Doors
              </Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi1" onClick={handleItemClick}>Glass Table Tops</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi2" onClick={handleItemClick}>Activity/Gym Mirror</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi2" onClick={handleItemClick}>Activity/Gym Mirror</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi3" onClick={handleItemClick}>Plexi and Acrylic Glass</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi4" onClick={handleItemClick}>Tempered Glass</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi5" onClick={handleItemClick}>Insulated Glass</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi6" onClick={handleItemClick}>Mirror / LED Glass</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi7" onClick={handleItemClick}>Glass Chair Mats</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi8" onClick={handleItemClick}>Cabinet Glass</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi9" onClick={handleItemClick}>Glass Erase Board</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi10" onClick={handleItemClick}>Custom Cut Glass</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi11" onClick={handleItemClick}>Glass Shelves</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi12" onClick={handleItemClick}>Five Rated Glass</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi13" onClick={handleItemClick}>Bullet Resistant Glass</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi14" onClick={handleItemClick}>Laminated Glass</Dropdown.Item>
            <Dropdown.Item href="#" style={{color: 'white', background: 'transparent', fontSize: '15px', fontWeight: 500, paddingBottom: '10px'}} id="listi15" onClick={handleItemClick}>Glass Railing</Dropdown.Item>
          </Dropdown.Menu>
          
          
        
        </Dropdown>
        </div>
       
      </div>
    </Col>
          <Col md={1} className="bulkbuy"><button>Bulk Buy</button></Col>
          <Col md={1} className="promotions"><button>Promotions</button></Col>
          <Col md={2} className="desideas"><button>Design Ideas</button></Col>
          <Col md={2} className="propart"><button>Become A Pro Partner</button></Col>
          <Col md={1} className="ecat"><button>E-Catalog</button></Col>
          <Col md={1}></Col>
          <Col md={2} className="quote">
          <div className='greybox'>
          <button>Request A Quote</button>
          </div>
          </Col>
        </Row>
        </div>
        {isBluemenuVisible &&
        ReactDOM.createPortal(
          <div>
            <Bluemenu />
          </div>,
          document.body
        )}
      </Container>
      
      </>
  )
}


export default Nav;
