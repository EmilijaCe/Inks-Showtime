import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'

function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function Login() {
        const elem = document.getElementById("responsetext");
        if (username != "" && password != "") {
            const response = await fetch(`https://localhost:5294/api/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, password }),
                credentials: "include"
            });
            if (response.ok) {
                const access_token = await response.json();
                window.sessionStorage.setItem('access_token', access_token.accessToken);
                console.log(access_token.accessToken);
                navigate('/categories');
            }
            else {
                elem.style.color = "red";
                elem.innerHTML = "Username or password is invalid";
            }
        }
    }

    return (
        <div className="authWindow">
            <div className="titleBorder">
                <h1>Login</h1>
            </div>
            <div style={{marginTop: 40}} >
                <TextField onChange={(e) => setUsername(e.target.value)} color="darkpink" label="Username" variant="outlined" />
            </div>
            <div style={{ marginTop: 15}}>
                <TextField onChange={(e) => setPassword(e.target.value)} color="darkpink" label="Password" variant="outlined" type="password" />
            </div>
            <div style={{ marginTop: 30 }}>
                <Button onClick={Login} color="pink" variant="contained">login</Button>
            </div>
            <p style={{ marginTop: 30 }} id="responsetext" ></p>
        </div>
  );
}

export default LoginPage;