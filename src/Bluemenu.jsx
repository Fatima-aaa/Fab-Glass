import { Dropdown } from 'react-bootstrap';
import React, { useState, useRef, useEffect } from 'react';
import qmark from './assets/qmark.png'
import fabLogo from './assets/fabglass.png'
import arrow from './assets/yellowbox.png'
import cart from './assets/cart.png'
import searchicon from './assets/searchicon.png'
import './css/nav.css';
import loyalty from './assets/loyalty.png'
import chatgptimg from './assets/chatgptimg.png'
import caller from './assets/caller.png'
import 'bootstrap/dist/css/bootstrap.min.css';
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

function Bluemenu({ isVisible, toggleVisibility }) {

  
    return (
        <div  id="bluemenu" >
              <div className="showerdoor" id='showerdoor'>
              <Row>
                {/* Left Section */}
                <Col md={8}>
                  {/* Heading Row */}
                  <div className="heading-row">
                    <Row>
                      <Col md={12}>
                        Build Your Own <b>Custom Shower Door</b> 
                      </Col>
                    </Row>
                  </div>
          
                  {/* Content Row 2 */}
                  <div className="heading-row2">
                    <Row>
                      <Col md={12}>
                        <div className="d-flex" style={{ paddingTop: '30px', paddingBottom: '30px' }}>
                          {/* Glass Shower Doors */}
                          <div className="d-flex flex-column justify-content-center" style={{ width: '20%', marginLeft: '20px', marginRight: '20px' }}>
                            <a href="#" target="_blank">
                              <img 
                                src={glassShowerDoor} 
                                className="glassShowerDoor img-fluid" 
                                alt="glass logo" 
                              />
                            </a>
                            <button>Shower Door Glass</button>
                          </div>
          
                          {/* Shower Enclosure */}
                          <div className="d-flex flex-column justify-content-center" style={{ width: '20%', marginLeft: '20px', marginRight: '20px' }}>
                            <a href="#" target="_blank">
                              <img 
                                src={showerEnclosure} 
                                className="showerEnclosure img-fluid" 
                                alt="glass logo" 
                              />
                            </a>
                            <button>Shower Enclosure</button>
                          </div>
          
                          {/* Bathtub Shower Doors */}
                          <div className="d-flex flex-column justify-content-center" style={{ width: '20%', marginLeft: '20px', marginRight: '20px' }}>
                            <a href="#" target="_blank">
                              <img 
                                src={bathtubShowerDoors} 
                                className="bathtubShowerDoors img-fluid" 
                                alt="glass logo" 
                              />
                            </a>
                            <button>Bathtub Shower Doors</button>
                          </div>
          
                          {/* Neo Angle Shower Doors */}
                          <div className="d-flex flex-column justify-content-center" style={{ width: '20%', marginLeft: '20px', marginRight: '20px' }}>
                            <a href="#" target="_blank">
                              <img 
                                src={neoAngle} 
                                className="neoAngle img-fluid" 
                                alt="glass logo" 
                              />
                            </a>
                            <button>Neoangle Glass</button>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
          
                  {/* Content Row 3 */}
                  <div className="heading-row3" style={{ paddingTop: '10px' }}>
                    <Row>
                      <Col md={3}>
                        <div className="d-flex flex-column justify-content-center" style={{ marginLeft: '20px' }}>
                          <a href="#" target="_blank">
                            <img 
                              src={steamShowerDoor} 
                              className="steamshower img-fluid" 
                              alt="glass logo" 
                            />
                          </a>
                          <button>Steam Shower Doors</button>
                        </div>
                      </Col>
          
                      <Col md={3}>
                        <div className="d-flex flex-column justify-content-center">
                          <a href="#" target="_blank">
                            <img 
                              src={cornerShowerDoor} 
                              className="cornershower img-fluid" 
                              alt="glass logo" 
                            />
                          </a>
                          <button>Corner Shower Doors</button>
                        </div>
                      </Col>
          
                      <Col md={6}>
                        <div className="p-4 border border-white rounded" style={{height: '85%'}}>
                          <div className="promo-container">
                          <p style={{ fontSize: '12px', fontWeight: 800, color: 'white'}}>Save Up to</p>
                          <p style={{ fontSize: '24px', fontWeight: 900, color: '#ffbe22', marginTop: '-15px', marginBottom: '-4px'}}>$300 off</p>
                          <p style={{ fontSize: '12px', fontWeight: 800, color: 'white' }}>On Glass Shower Coating</p>
                          <p style={{ fontSize: '9px', color: 'white', marginTop: '-5px', marginBottom: '3px'}}>Select Diamondize XP Coating in the Configurator</p>
                          <p style={{ fontSize: '9px', color: 'white' }}>Limited Time Only</p>
                          <button style={{ border: '1px solid #fbcb35', backgroundColor: '#fbcb35', color: '#0062a9', width: '100px', fontSize: '12px', fontWeight: 800 , marginTop: '-5px'}}>Order Now</button>
                          <p style={{ fontSize: '9px', color: 'white' }}>Valid Till: Sunday, January 12, 2025</p>
                          </div>
                        </div>
                      </Col>
                    </Row>
                    <Row style={{ marginTop: '20px' }}>
                      <Col md={6}>
                      <button style={{ width: '100%', height: '35px', backgroundColor: '#ea623d', border: '1px solid #ea623d', fontSize: '15px' }}><b>Order A Custom Cut</b> Shower Door</button>
                      </Col>
                      <Col md={3}>
                      <button style={{ border: '0px' }}>
                      <a href="#" target="_blank">
                            <img 
                              src={hardware} 
                              className="hardware img-fluid" 
                              alt="glass logo" 
                            />
                          </a>
                      </button>
                      </Col>
                      <Col md={3} style={{marginTop: '-11px'}}>
                      <button style={{ border: '0px' }}> 
                        <a href="#" target="_blank">
                            <img 
                              src={contactt} 
                              className="contactt img-fluid" 
                              alt="glass logo" 
                            />
                          </a></button>
                      </Col>
                    </Row>
                  </div>
                </Col>
          
                {/* Right Section */}
                <Col md={4}>
                  <div className="heading-row">
                    <Row>
                      <Col md={12} style={{ marginBottom: '-6px'}}>
                       <p style={{ fontSize: '13px', fontWeight: 600, textAlign: 'justify', marginTop: '10px' }}> Ready To Ship Stock</p>
                      </Col>
                    </Row>
                  </div>
                  <div className="imgcolrow2">
                    <Row g={3} className="row-cols-1" style={{ marginBottom: '10px', marginTop: '16px' }}>
                      <Col md={6} className="mb-3">
                      <a href="#" target="_blank">
                              <img 
                                src={p1} 
                                className="p1 img-fluid rounded" 
                                alt="glass logo" 
                              />
                            </a>
                      </Col>
                      <Col md={6} className="mb-3">
                      <a href="#" target="_blank">
                              <img 
                                src={p2} 
                                className="p2 img-fluid rounded" 
                                alt="glass logo" 
                              />
                            </a>
                      </Col>
                    </Row>
                  </div>
                  <div className="imgcolrow3">
                    <Row g={3} className="row-cols-1" style={{ marginBottom: '10px' }}>
                      <Col md={6} className="mb-3">
                      <a href="#" target="_blank">
                              <img 
                                src={p3} 
                                className="p3 img-fluid rounded" 
                                alt="glass logo" 
                              />
                            </a>
                      </Col>
                      <Col md={6} className="mb-3">
                      <a href="#" target="_blank">
                              <img 
                                src={p4} 
                                className="p4 img-fluid rounded" 
                                alt="glass logo" 
                              />
                            </a>
                      </Col>
                    </Row>
                  </div>
                  <div className="imgcolrow4">
                    <Row g={3} className="row-cols-1">
                      <Col md={6} className="mb-3">
                      <a href="#" target="_blank">
                              <img 
                                src={p5} 
                                className="p5 img-fluid rounded" 
                                alt="glass logo" 
                              />
                            </a>
                      </Col>
                      <Col md={6} className="mb-3">
                      <a href="#" target="_blank">
                              <img 
                                src={p6} 
                                className="p6 img-fluid rounded" 
                                alt="glass logo" 
                              />
                            </a>
                      </Col>
                    </Row>
                  </div>
                </Col>
              </Row>
              </div>
        </div>      
    );
}

export default Bluemenu;
