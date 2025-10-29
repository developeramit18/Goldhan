import React, { useRef } from 'react'
import { FaEnvelope, FaFacebook, FaGoogle, FaLinkedin, FaLock, FaTwitter, FaUser } from 'react-icons/fa'

export default function AuthForm() {
    const containerRef = useRef();

  return (
    <div className='container' ref={containerRef}>
        <div className='forms-container'>
            <div className='signin-signup'>
            <form action="#" className="sign-in-form">
            <h2 className="title">Sign in</h2>
            <div className="input-field">
              <FaUser className='icon'/>
              <input type="text" placeholder="Username" />
            </div>
            <div className="input-field">
              <FaLock className="icon"/>
              <input type="password" placeholder="Password" />
            </div>
            <input type="submit" value="Login" className="btn solid" />
          </form>
          <form action="#" className="sign-up-form">
            <h2 className="title">Sign up</h2>
            <div className="input-field">
              <FaUser className='icon'/>
              <input type="text" placeholder="Username" />
            </div>
            <div className="input-field">
              <FaEnvelope className='icon' />
              <input type="email" placeholder="Email" />
            </div>
            <div className="input-field">
              <FaLock className="icon"/>
              <input type="password" placeholder="Password" />
            </div>
            <input type="submit" className="btn" value="Sign up" />
          </form>

            </div>
        </div>
        <div className="panels-container">
        <div className="panel left-panel">
          <div className="content">
            <h3>New here ?</h3>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Debitis,
              ex ratione. Aliquid!
            </p>
            <button onClick={()=>containerRef.current.classList.add('sign-up-mode')} className="btn transparent" id="sign-up-btn">
              Sign up
            </button>
          </div>
          <img src="img/log.svg" className="image" alt="" />
        </div>
        <div className="panel right-panel">
          <div className="content">
            <h3>One of us ?</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
              laboriosam ad deleniti.
            </p>
            <button onClick={()=>containerRef.current.classList.remove('sign-up-mode')} className="btn transparent" id="sign-in-btn">
              Sign in
            </button>
          </div>
          <img src="img/register.svg" className="image" alt="" />
        </div>
      </div>
    </div>
  )
}
