import React, { useState } from 'react'
import { Button, Paper, TextField } from '@mui/material'
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from '../config/firebase'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

const LogIn = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const GetData = (event) => {
        event.preventDefault()

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user
                console.log(user)

                Swal.fire({
                    icon: 'success',
                    title: 'Login Successful!',
                    confirmButtonColor: '#3085d6',
                }).then(() => {
                    navigate("/")
                })
            })
            .catch((error) => {
                console.error(error.message)
                Swal.fire({
                    icon: 'error',
                    title: 'Login Failed!',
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
            background: 'linear-gradient(to right, #ff5f6d, #ffc371)',
        }}>
            <form onSubmit={GetData}>
                <Paper elevation={24} style={{ padding: "30px", width: "350px" }}>
                    <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Login Form</h1>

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

export default LogIn
