import React, { useState, useEffect } from 'react';
import { createEmployee, getEmployeeById, updateEmployee } from '../services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';

const EmployeeComponent = () => {
    // 1. State for form fields
    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [email, setEmail] = useState('');
    
    // State for validation errors
    const [errors, setErrors] = useState({});

    // Hooks
    const navigate = useNavigate();
    // Use useParams to read the 'id' from the URL (e.g., /edit-employee/1)
    const { id } = useParams(); 

    // 2. Form Validation Function
    function validateForm() {
        let valid = true;
        const errorsCopy = {};

        if (firstname.trim()) {
            errorsCopy.firstname = '';
        } else {
            errorsCopy.firstname = 'First name is required';
            valid = false;
        }

        if (lastname.trim()) {
            errorsCopy.lastname = '';
        } else {
            errorsCopy.lastname = 'Last name is required';
            valid = false;
        }
        
        // Simple email regex validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.trim() && emailRegex.test(email)) {
            errorsCopy.email = '';
        } else {
            errorsCopy.email = 'Valid email is required';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    //  Save or Update Submission Handler
    function saveOrUpdateEmployee(e) {
        e.preventDefault(); // Prevent default form submission

        if (validateForm()) {
            const employee = { firstname, lastname, email };
            console.log(employee);

            if (id) {
                // UPDATE Logic (ID is present in URL)
                updateEmployee(id, employee).then(() => {
                    navigate('/employees');
                }).catch(error => {
                    console.error("Error updating employee:", error);
                });
            } else {
                // ADD Logic (No ID in URL)
                createEmployee(employee).then(() => {
                    navigate('/employees');
                }).catch(error => {
                    console.error("Error creating employee:", error);
                });
            }
        }
    }

    // 4. useEffect to fetch data when 'id' is present (for UPDATE)
    useEffect(() => {
        // Only run this if an ID is found in the URL params
        if (id) {
            getEmployeeById(id).then((response) => {
                setFirstname(response.data.firstname);
                setLastname(response.data.lastname);
                setEmail(response.data.email);
            }).catch(error => {
                console.error("Error fetching employee for update:", error);
            });
        }
    }, [id]); // Dependency array: run when 'id' changes

    // 5. Helper function to determine title
    function pageTitle() {
        return id ? 'Update Employee' : 'Add Employee';
    }

    return (
        <div className='container'>
            <br /> <br />
            <div className='row'>
                <div className='card col-md-6 offset-md-3 offset-md-3'>
                    <h2 className='text-center'>{pageTitle()}</h2>
                    <div className='card-body'>
                        <form>
                            {/* First Name Field */}
                            <div className='form-group mb-2'>
                                <label className='form-label'>First Name:</label>
                                <input
                                    type='text'
                                    placeholder='Enter Employee First Name'
                                    name='firstname'
                                    value={firstname}
                                    className={`form-control ${errors.firstname ? 'is-invalid' : ''}`}
                                    onChange={(e) => setFirstname(e.target.value)}
                                />
                                {errors.firstname && <div className='invalid-feedback'>{errors.firstname}</div>}
                            </div>
                            
                            {/* Last Name Field */}
                            <div className='form-group mb-2'>
                                <label className='form-label'>Last Name:</label>
                                <input
                                    type='text'
                                    placeholder='Enter Employee Last Name'
                                    name='lastname'
                                    value={lastname}
                                    className={`form-control ${errors.lastname ? 'is-invalid' : ''}`}
                                    onChange={(e) => setLastname(e.target.value)}
                                />
                                {errors.lastname && <div className='invalid-feedback'>{errors.lastname}</div>}
                            </div>
                            
                            {/* Email Field */}
                            <div className='form-group mb-2'>
                                <label className='form-label'>Email:</label>
                                <input
                                    type='email'
                                    placeholder='Enter Employee Email'
                                    name='email'
                                    value={email}
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                            </div>
                            
                            {/* Save/Update and Cancel Buttons */}
                            <button className='btn btn-success' onClick={saveOrUpdateEmployee}>
                                {id ? 'Update' : 'Save'}
                            </button>
                            <button 
                                className='btn btn-danger' 
                                onClick={() => navigate('/employees')} 
                                style={{ marginLeft: '10px' }}
                            >
                                Cancel
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeComponent;