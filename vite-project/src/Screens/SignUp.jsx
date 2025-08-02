import React, { useState } from 'react'
import { Button, Paper, TextField } from '@mui/material'
import { auth } from '../config/firebase'
import { createUserWithEmailAndPassword } from "firebase/auth"
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

const SignUp = () => {
    const navigate = useNavigate()

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const SignUpForm = (event) => {
        event.preventDefault()
        console.log(name, email, password)

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user
                console.log(user)

                Swal.fire({
                    icon: 'success',
                    title: 'SignUp Successful!',
                    text: 'You have successfully created an account.',
                    confirmButtonColor: '#3085d6',
                }).then(() => {
                    navigate("/login")
                })
            })
            .catch((error) => {
                console.log(error.message)
                Swal.fire({
                    icon: 'error',
                    title: 'SignUp Failed!',
                    text: error.message,
                    confirmButtonColor: '#d33',
                })
            })
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'linear-gradient(to right, #00c6ff, #0072ff)',
        }}>
            <form onSubmit={SignUpForm}>
                <Paper elevation={24} style={{ padding: "30px", width: "350px" }}>
                    <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Sign Up Form</h1>

                    <TextField
                        style={{ marginBottom: "20px" }}
                        fullWidth
                        required
                        onChange={(e) => setName(e.target.value)}
                        label="Enter Name"
                    />

                    <TextField
                        style={{ marginBottom: "20px" }}
                        fullWidth
                        required
                        onChange={(e) => setEmail(e.target.value)}
                        label="Enter Email"
                        type="email"
                    />

                    <TextField
                        style={{ marginBottom: "20px" }}
                        fullWidth
                        required
                        onChange={(e) => setPassword(e.target.value)}
                        label="Enter Password"
                        type="password"
                    />

                    <Button type="submit" fullWidth variant="contained" color="primary">
                        Submit
                    </Button>
                </Paper>
            </form>
        </div>
    )
}

export default SignUp
