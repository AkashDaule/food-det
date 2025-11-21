import React, { useState, useContext, useRef } from 'react';
import './LoginPopup.css';
import crossIcon from '../../assets/cross_icon.png';
import { UserContext } from '../../Context/UserContext';
import Toast from '../Toast/Toast';

interface LoginPopupProps {
  setShowLogin: React.Dispatch<React.SetStateAction<boolean>>;
}

const LoginPopup: React.FC<LoginPopupProps> = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState<'Login' | 'Sign Up'>('Login');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const userContext = useContext(UserContext);
  const formRef = useRef<HTMLFormElement>(null);

  if (!userContext) {
    throw new Error('UserContext must be used within UserContextProvider');
  }

  const { register, login } = userContext;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (currState === 'Sign Up') {
      const name = formData.get('name') as string;
      const email = formData.get('email') as string;
      const password = formData.get('password') as string;
      const street = formData.get('street') as string;
      const city = formData.get('city') as string;
      const state = formData.get('state') as string;
      const zipCode = formData.get('zipCode') as string;
      const phoneNumber = formData.get('phoneNumber') as string;

      const result = await register({
        name,
        email,
        password,
        address: {
          street,
          city,
          state,
          zipCode,
          phoneNumber,
        },
      });

      if (result.success) {
        setToastMessage(result.message || 'Account created successfully!');
        setIsError(false);
        setShowToast(true);
        setTimeout(() => {
          setShowLogin(false);
          setCurrState('Login');
          form.reset();
        }, 1500);
      } else {
        setToastMessage(result.message || 'Registration failed. Please try again.');
        setIsError(true);
        setShowToast(true);
      }
    } else {
      const email = formData.get('email') as string;
      const password = formData.get('password') as string;

      const result = await login(email, password);

      if (result.success) {
        setToastMessage(result.message || 'Login successful!');
        setIsError(false);
        setShowToast(true);
        setTimeout(() => {
          setShowLogin(false);
          form.reset();
        }, 1500);
      } else {
        setToastMessage(result.message || 'Invalid email or password.');
        setIsError(true);
        setShowToast(true);
      }
    }
  };

  return (
    <>
      <div className="login-popup">
        <form ref={formRef} className="login-popup-container" onSubmit={handleSubmit}>
          <div className="login-popup-title">
            <h2>{currState}</h2>
            <img onClick={() => setShowLogin(false)} src={crossIcon} alt="" />
          </div>
          <div className="login-popup-inputs">
            {currState === 'Login' ? null : (
              <>
                <input type="text" name="name" placeholder="Your name" required />
                <input type="text" name="street" placeholder="Street Address" required />
                <div className="login-popup-multi-fields">
                  <input type="text" name="city" placeholder="City" required />
                  <input type="text" name="state" placeholder="State" required />
                </div>
                <div className="login-popup-multi-fields">
                  <input type="text" name="zipCode" placeholder="Zip Code" required />
                  <input type="tel" name="phoneNumber" placeholder="Phone Number" required />
                </div>
              </>
            )}
            <input type="email" name="email" placeholder="Your email" required />
            <input type="password" name="password" placeholder="Password" required />
          </div>
          <button type="submit">{currState === 'Sign Up' ? 'Create account' : 'Login'}</button>
          <div className="login-popup-condition">
            <input type="checkbox" required={currState === 'Sign Up'} />
            <p>By continuing, I agree to the terms of use & privacy policy.</p>
          </div>
          {currState === 'Login' ? (
            <p>
              Create account? <span onClick={() => setCurrState('Sign Up')}>Click here</span>
            </p>
          ) : (
            <p>
              Already have an account? <span onClick={() => setCurrState('Login')}>Login here</span>
            </p>
          )}
        </form>
      </div>
      <Toast
        message={toastMessage}
        show={showToast}
        onClose={() => setShowToast(false)}
        isError={isError}
      />
    </>
  );
};

export default LoginPopup;
