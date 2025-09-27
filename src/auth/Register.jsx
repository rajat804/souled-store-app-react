import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import '../styles/register.css';


export default function Register() {
    const [registerUser, setRegisterUser] = useState({ name: '', lastname: '', phoneno: '', email: '', password: '', conpassword: '' });
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault(); // By default, form page reload kar deta hai jab "Submit" button press hota hai. Agar aap chahte ho ki page reload na ho, sirf JS ke through data handle ho, toh e.preventDefault() ka use hota hai.
        
        // JSON.parse multiple array koh store krne h help krta hai.
        const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");

        // check if phoneno already exists .
        const userExist = existingUsers.find(user => user.phoneno === registerUser.phoneno);
        if (userExist) {
            alert('User with this phone number already exists!');
            return;
        }

        // check password and confirmpassword
        if (registerUser.password !== registerUser.conpassword) {
            alert("Passwords do not match!");
            return;
        }


        // remove confirmpassword before to saveing data.

        const { conpassword, ...userDataToSave } = registerUser;
        // generate userid.
        const userid = 'user-' + Date.now();
        // users with userid.
        const newUsers = {
            userid : userid,
            ...userDataToSave
        }
        //  add new user 
        const updatesuser = [...existingUsers, newUsers];

        // save data

        localStorage.setItem('users', JSON.stringify(updatesuser));
        alert('Registered successfully!');
        setRegisterUser({ name: '', lastname: '', phoneno: '', email: '', password: '', conpassword: '' })
        navigate('/login');
    }

    return (
        <div className="py-5 px-2">
            <div className="container border border-success form-main-bxo p-3 rounded shadow" style={{ width: '40vw' }}>
                <form onSubmit={handleRegister}>
                    <div className="row">
                        <div className="col-md-6 col-6">
                            <label htmlFor="name" className="form-label">Name <span className="text-danger"> *</span></label>
                            <input type="text" name="name" value={registerUser.name} onChange={(e) => setRegisterUser({ ...registerUser, name: e.target.value })} className="register-input mb-3" placeholder='Rajat' />
                        </div>
                        <div className="col-md-6 col-6">
                            <label htmlFor="lastname" className="form-label">Lastname <span className="text-danger"> *</span></label>
                            <input type="text" name="lastname" value={registerUser.lastname} onChange={(e) => setRegisterUser({ ...registerUser, lastname: e.target.value })} className="register-input mb-3" placeholder='Rajput' />
                        </div>
                        <div className="col-md-6">
                            <label htmlFor="phone" className="form-label">Phone No <span className="text-danger"> *</span></label>
                            <input type="tel" maxLength={10} name="phone" value={registerUser.phoneno} onChange={(e) => setRegisterUser({ ...registerUser, phoneno: e.target.value })} className="register-input mb-3" placeholder='74107*****' />
                        </div>
                        <div className="col-md-6">
                            <label htmlFor="email" className="form-label">Email ID <span className="text-danger"> *</span></label>
                            <input type="email" name="email" value={registerUser.email} onChange={(e) => setRegisterUser({ ...registerUser, email: e.target.value })} className="register-input mb-3" placeholder='example654@gmail.com' />
                        </div>

                        <div className="col-md-6">
                            <label htmlFor="pswd" className="form-label">Password <span className="text-danger"> *</span></label>
                            <input type="password" name="pswd" value={registerUser.password} onChange={(e) => setRegisterUser({ ...registerUser, password: e.target.value })} className="register-input mb-3" placeholder='*****' />
                        </div>
                        <div className="col-md-6">
                            <label htmlFor="conpswd" className="form-label">Confirm Password <span className="text-danger"> *</span></label>
                            <input type="password" name="conpswd" value={registerUser.conpassword} onChange={(e) => setRegisterUser({ ...registerUser, conpassword: e.target.value })} className="register-input mb-3" placeholder='*****' />
                        </div>
                    </div>
                    <div className="d-flex justify-content-center w-100 mt-3">
                        <button type='submit' className="btn form-submit-btn">Submit</button>
                    </div>
                </form>

                <p className='text-center mt-3'>You have already register so, <Link to="/login">Login account...</Link></p>
            </div>
        </div>
    )
}
