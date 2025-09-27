import React, { useState } from 'react'
import { Link , useNavigate, useLocation } from 'react-router-dom';
export default function Login() {

  const [loginUser, setloginUser] = useState({ enterphoneno: '', enterpassword: '' });
  const navigate = useNavigate();
  const location = useLocation(); 
  const from = location.state?.from?.pathname || "/";  // Jab koi page login ke bina access hota hai (e.g., protected page), toh us page ka address location.state.from.pathname me store kiya jata hai. 
  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const matchUsers = users.find(user => 
      user.phoneno === loginUser.enterphoneno && 
      user.password === loginUser.enterpassword
    );
    if (matchUsers) {
      alert("Login success");
      localStorage.setItem('currentUser', JSON.stringify(matchUsers));
      // location();
      navigate(from, {replace : true});
    } else {
      alert("Invalid credentials, Please Register First!");
      navigate("/register");
    
    }
  }
// maine user koh register or login kr diya or login users ka data bhi currentUser per save kara diya localstroage per. or ab ye chata hu ki jab koi login kre toh session m hum ki
  return (
    <div className="py-5 px-2">
      <div className="container border border-success form-main-bxo p-3 rounded shadow" style={{ width: '40vw' }}>
        <form onSubmit={handleLogin}>
          <div className="row">
            <div className="col-md-6">
              <label htmlFor="phone" className="form-label">Phone No <span className="text-danger"> *</span></label>
              <input type="tel" maxLength={10} name="phone" value={loginUser.enterphoneno} onChange={(e) => setloginUser({ ...loginUser, enterphoneno: e.target.value })} className="register-input mb-3" placeholder='74107*****' />
            </div>
            <div className="col-md-6">
              <label htmlFor="pswd" className="form-label">Password <span className="text-danger"> *</span></label>
              <input type="password" name="pswd" value={loginUser.enterpassword} onChange={(e) => setloginUser({ ...loginUser, enterpassword: e.target.value })} className="register-input mb-3" placeholder='*****' />
            </div>
          </div>
          <div className="d-flex justify-content-center w-100 mt-3">
            <button type='submit' className="btn form-submit-btn">Submit</button>
          </div>
        </form>

        <p className='text-center mt-3'>You don’t have an account?, <Link to="/register">Register...</Link></p>
      </div>
    </div>
  )
}
