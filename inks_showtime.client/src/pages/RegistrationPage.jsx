import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import { serverURL } from '../App.jsx';

function RegistrationPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    async function Register() {
        const elem = document.getElementById("responsetext");
        if (username != "" && password != "") {
            const response = await fetch(`${serverURL}/api/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, password })
            });
            if (response.ok) {
                elem.style.color = "green";
                elem.innerHTML = "Registration succeeded";
            }
            else {
                elem.style.color = "red";
                elem.innerHTML = "Registration failed";
            }
        }
    }

  return (
      <div className="authWindow" >
          <div className="titleBorder" >
              <h1>Registration</h1>
          </div>
          <div style={{ marginTop: 40 }}>
              <TextField onChange={(e) => setUsername(e.target.value)} color="darkpink" label="Username" variant="outlined" />
          </div>
          <div style={{ marginTop: 15 }}>
              <TextField onChange={(e) => setPassword(e.target.value)} color="darkpink" label="Password" variant="outlined" type="password" />
          </div>
          <div style={{ marginTop: 30 }}>
              <Button onClick={Register} color="pink" variant="contained" >register</Button>
          </div>
          <p style={{ marginTop: 30 }} id="responsetext" ></p>
      </div>
  );
}

export default RegistrationPage;