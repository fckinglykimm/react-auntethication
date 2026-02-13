import React from 'react'
import './index.css'
import './App.css'

const App = () => {
  const [isChecked, setIsChecked] = React.useState(false)
  const [isAnimating, setIsAnimating] = React.useState(false)

  const handleLoginClick = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setIsAnimating(false)
    }, 800)
  }

  return (
    <div className='App'>
      <div className='header'>
        <h1>Login to Your Account</h1>
        <p className='header-p'>And exploreyour 141 account</p>
      </div>
      <div className='google-div'>
        <button className='google-button'>
          <img src='src/assets/google.png' alt='Google Icon' className='google-icon' />
          Continue with Google
        </button>
        <div className='divider'>
          <span>or Sign in with Email</span>
        </div>
      </div>
      <div className='form'>
        <div className='form-element'>
          <p className='form-p'>Email</p>
          <input type='email' placeholder='Youremail@example.com' className='form-input' />
        </div>
        <div className='form-element'>
          <p className='form-p'>Password</p>
          <input type='password' placeholder='Enter your password' className='form-input' />
        </div>
        <div className='form-secondary'>
          <div className='checkbox-container'>
            <input 
              type='checkbox' 
              className='check-box' 
              checked={isChecked}
              onChange={() => setIsChecked(!isChecked)}
            />
            <label className='checkbox-label'>Remember Me</label>
          </div>
          <a href='#'>Forgot Password?</a>
        </div>
        <div className='form-button'>
          <button 
            className={`button-form ${isAnimating ? 'animate' : ''}`}
            onClick={handleLoginClick}
          >
            Login
          </button>
        </div>

      </div>
      <div className='footer'>
      <p className='footer-p'>Not registered yet?</p>
        <a href='#'>Create an account</a>
      </div>
    </div>
  )
}

export default App