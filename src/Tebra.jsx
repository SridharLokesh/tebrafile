import React from 'react'
import { FiLogIn,FiArrowUpRight , FiPhoneCall, FiChevronDown, FiVolume2,FiUsers  } from "react-icons/fi";
import logo from "./assets/tebralogo.png"
import getapp from "./assets/getapp.png"
import docs from "./assets/docs.webp"
import screen1 from "./assets/screen1.png"
import scope from "./assets/scope.png"
import arrow from "./assets/arrow.png"
import bill from "./assets/bill.png"
import screen2 from "./assets/screen2.webp"
import bg from "./assets/hero-bg1.jpg"
// import logo from "./assets/tebralogo.png"


export const Tebra = () => {
  return (
    <div>
         <div className="navbar-wrapper">
      {/* Top Promo Banner */}
      <div className="promo-bar">
        <FiVolume2 className="promo-icon" />
        <p>
          <a href="#">
            Billing revenue calculator | Estimate your monthly revenue leaks in
            90 seconds →
          </a>
        </p>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="upper">
                <a href="#" className="sign-in">
            Sign In <FiLogIn />
          </a>
          <a href="#" className="help-center">
            Help Center
          </a>
          <div className="call-sales">
            <a href="#" className="help-center">
            call sales
          </a>
            <FiPhoneCall />
            <span>(866) 938-3272</span>
          </div>
            </div>
        <div className="nav-left">
          <div className="logo">
            <img src={logo} alt="logo" />
          </div>
          <div className="menus">
            <ul className="nav-links">
            <li>
              Products <FiChevronDown />
            </li>
            <li>Pricing</li>
            <li>
              About <FiChevronDown />
            </li>
            <li>Case Studies</li>
            <li>
              Resources <FiChevronDown />
            </li>
          </ul>
          </div>
          <div className="nav-right">
            
          
          <button className="tour-btn">Take a tour</button>
          <button className="demo-btn">Get a demo</button>
        </div>
          
        </div>

        
      </nav>
    </div>


    <div className="full-container">
        <div className="left-container">
             <div className="badge-container">
      <div className="badge-left">
        <img src={getapp} alt="G2 Logo" className="g2-logo" />
        <p className="badge-text">
          Leader in Medical Practice<br />Management and Billing
        </p>
      </div>

      <div className="divider"></div>

      <div className="badge-right">
        <div className="avatars">
            <img src={docs} alt="" />
        </div>
        <p className="trust-text">Trusted by 150,000 providers</p>
      </div>
    </div>

    <div className="ehr-container">
      <h1 className="ehr-title">
        Run your entire <br />
        practice with one <br />
        EHR+ platform
      </h1>
      <p className="ehr-subtext">
        Tebra’s EHR+ platform connects care, billing, scheduling, and more.
        Built-in AI speeds up notes, handles reviews, and automates repetitive
        admin work.
      </p>

      <div className="ehr-buttons">
        <button className="demo-btn">Get a demo</button>
        <button className="explore-btn">
          Explore for free <FiArrowUpRight size={16} />
        </button>
      </div>
    </div>
        </div>

        <div className="right-container">
            <div className="right-sec">
            <img src={bg} alt="" className='bgim'/>
            <img src={screen1} alt="" className='screen11'/>
            <div className="billsec">
            <img src={bill} alt="" className='bill'/>
                <h4>BILLING</h4>
            </div>
            <div className="arrowsec">
            <img src={arrow} alt="" className='arrow'/>
                <h4>PATIENT EXPERIENCE</h4>
            </div>
            <div className="scopesec">
            <img src={scope} alt="" className='scope'/>
                <h4>EHR</h4>
            </div>
            <h4 className='outertext1'>Automated Billing</h4>
            <h4 className='outertext2'>eLabs and eRX</h4>

            <div className="line-container1">
      <div className="dotted-line"></div>
    </div>
    <div className="line-container2">
      <div className="dotted-line"></div>
    </div>
    <div className="line-container3">
      <div className="dotted-line"></div>
    </div>
    <div className="line-container4">
      <div className="dotted-line"></div>
    </div>
    <div className="line-container5">
      <div className="dotted-line"></div>
    </div>
            <img src={screen2} alt="" className='screen2'/>
            <h4 className='outertext3'>Patient Online Scheduling</h4>


            </div>
        </div>
    </div>
    </div>
  )
}
