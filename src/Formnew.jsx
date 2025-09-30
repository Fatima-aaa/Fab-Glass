import React, { useState, useEffect, useRef } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/formnew.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import { Button, FormControl } from 'react-bootstrap';
import google from './assets/google.png';

function Formnew({ setUserName }) {
   const [firstName, setFirstName] = useState("");
  
    const handleSubmit = (e) => {
      e.preventDefault();
      setUserName(firstName); 
      
    };
  return (
    <>
        <div  id="formnew" style={{display: 'flex',justifyContent: 'center'}}>
        <div className="reg-form-box">
            <Container fluid >
                <Row>
                    <Col md={5} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                            <div className='google-btn-btn'>
                              <a href="#" target="_blank" style={{textDecoration: 'none', color: 'grey', marginLeft: '12px'}}>
                              <img 
                               src={google} 
                               className="google img-fluid" 
                               alt=" logo" 
                               style={{marginRight: '5px'}}
                              />
                              Continue with Google
                              </a>
                            </div>
                    </Col>
                    <Col md={1}>
                    <div className="separator">
                    <div className="line" style={{marginTop: '60px'}}></div>
                    <span>Or</span>
                    <div className="line"></div>
                    </div>
                    </Col>
                    <Col md={6}>

                            <h5 style={{fontSize: '22px', fontWeight: 600, marginTop: '20px'}}>Create New Account</h5>
                    
                            <Form onSubmit={handleSubmit} style={{ marginTop: "50px" }}>
                              <div style={{ display: "flex", justifyContent: "center" }}>
                              {/* First Name */}
                              <Form.Group style={{ width: "45%", marginLeft: "-20px", marginRight: "20px" }}>
                              <Form.Label htmlFor="firstname">First Name</Form.Label>
                              <Form.Control
                              type="text"
                              id="firstname"
                              name="firstname"
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              required
                              />
                              </Form.Group>

                             {/* Last Name */}
                              <Form.Group style={{ width: "45%", marginLeft: "20px", marginRight: "-20px" }}>
                              <Form.Label htmlFor="lastname">Last Name</Form.Label>
                              <Form.Control type="text" id="lastname" name="lastname" required />
                              </Form.Group>
                              </div>

                              {/* Email */}
                              <Form.Group className="mt-4">
                              <Form.Label htmlFor="email">Email Address</Form.Label>
                              <Form.Control type="email" id="email" name="email" required />
                              </Form.Group>

                              <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}>
                              {/* Password */}
                              <Form.Group style={{ width: "45%", marginLeft: "-20px", marginRight: "20px" }}>
                              <Form.Label htmlFor="password">Password</Form.Label>
                              <Form.Control type="password" id="password" name="password" required />
                              </Form.Group>

                             {/* Confirm Password */}
                              <Form.Group style={{ width: "45%", marginLeft: "20px", marginRight: "-20px" }}>
                              <Form.Label htmlFor="confirm-password">Confirm Password</Form.Label>
                              <Form.Control
                              type="password"
                              id="confirm-password"
                              name="confirm-password"
                              required
                              />
                              </Form.Group>
                              </div>

                              {/* Newsletter */}
                              <Form.Group
                              className="d-flex align-items-center mt-4"
                              style={{ justifyContent: "normal" }}
                              >
                              <Form.Check
                              type="checkbox"
                              id="newsletter"
                              name="newsletter"
                              style={{ width: "14px" }}
                              />
                              <Form.Label
                              htmlFor="newsletter"
                              style={{
                              fontSize: "12px",
                              marginLeft: "-25px",
                              fontWeight: 500,
                             marginBottom: "-2px",
                             }}
                             >
                             Sign Up for Newsletter
                             </Form.Label>
                             </Form.Group>

                             {/* Submit Button and Sign In Link */}
                             <div className="text-center mt-4">
                             <Button
                             type="submit"
                             style={{
                             border: "1px solid #007bff",
                             backgroundColor: "#007bff",
                             color: "white",
                             width: "150px",
                             height: "31px",
                             borderRadius: "4px",
                             paddingBottom: '30px'
                             }}
                             >
                             Create Account
                             </Button>
                             <div className="mt-2">
                             <a
                             href="#"
                             style={{
                             textDecoration: "none",
                              fontSize: "12px",
                              fontWeight: 600,
                              color: "#0062a",
                              }}
                              >
                              Sign in instead
                              </a>
                              </div>
                              </div>
                           </Form>


                    </Col>
                </Row>

                <Row style={{borderTop: '1px solid #ebe5e5'}}>
                  <Col md={3}>
                  </Col>

                  <Col md={6}>
                  <div className='bottom-form'>
                  <p style={{marginTop: '8px', color: 'grey'}}>Are you <b style={{color: '#94221d'}}>Pro?</b></p> 
                  <a
                   href="#"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="btn btn-signup-pro btnyellow2"
                   id="signup-for-pro"
                   name="signup-for-pro"
                   >
                   Sign Up for Pro
                    </a>
                    </div>
                    </Col>

                    <Col md={3}>
                    </Col>
                </Row>
            </Container>
        </div>
        </div>
    </>
  )
}

export default Formnew
