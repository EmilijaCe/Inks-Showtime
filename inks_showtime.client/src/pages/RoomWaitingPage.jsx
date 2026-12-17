import React, { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import UseAnimations from 'react-useanimations';
import loading from 'react-useanimations/lib/loading';
import Input from '@mui/material/Input';
import { serverURL } from '../App.jsx';
import ReloginModal from "@/pages/ReloginModal.jsx";
import AlertModal from "@/pages/AlertModal.jsx";


function RoomWaitingPage() {
    const { id } = useParams();
    const { rid } = useParams();
    const navigate = useNavigate();
    const [loadingg, setLoading] = useState(true);
    const [room, setRoom] = useState([]);
    const [topic, setTopic] = useState("");
    const [numPlayers, setNumPlayers] = useState(1);
    const [timeLimit, setTimeLimit] = useState(10);
    const [relogin, setRelogin] = useState(false);
    const [error, setError] = useState(null);
    const [isAdmin, setIsAdmin] = useState(null);

    async function Relogin() {
        const response = await fetch(`${serverURL}/api/refresh`, {
            method: "POST",
            credentials: "include"
        });
        if (response.ok) {
            const token = await response.json();
            window.sessionStorage.setItem("access_token", token.accessToken);
        }
        else setError("Failed to reload");
        setRelogin(false);
    }

    async function Save() {
        const response = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
            },
            credentials: "include",
            body: `{ "maxNumUsers": ${numPlayers}, "timeLimitMins": ${timeLimit}, "status": "Waiting", "currentTopic": "${topic}" }`
        });
    }
    
    async function IsAdmin() {
        const response = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}/admin`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
            },
            credentials: "include"
        });
        if (response.ok) {
            const isadm = await response.json();
            setIsAdmin(isadm);
        }
    }
    
    async function StartRound() {
        const response = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
            },
            credentials: "include",
            body: `{ "maxNumUsers": ${numPlayers}, "timeLimitMins": ${timeLimit}, "status": "Writing", "currentTopic": "${topic}" }`
        });
    }


    useEffect(() => {
        const loadPost = async () => {
            setLoading(true);

            if (window.sessionStorage.getItem("access_token") != null) {
                var base64Url = window.sessionStorage.getItem("access_token").split('.')[1];
                var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
                    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                }).join(''));

                const expires = JSON.parse(jsonPayload)["exp"];
                const current = Math.floor(Date.now() / 1000);

                if (current >= expires) {
                    setRelogin(true);
                }
                else {
                    const response = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}`);
                    if (response.ok) {
                        const r = await response.json()
                        setRoom(r);
                        setTopic(r.currentTopic);
                        setNumPlayers(r.maxNumUsers);
                        setTimeLimit(r.timeLimitMins);
                        IsAdmin();
                    }
                }
            }
            else setRelogin(true);

            let timer = setInterval(async function () {
                const response4 = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}`);
                if (response4.ok) {
                    const roominfo = await response4.json();
                    if (roominfo.status === "Writing") {
                        navigate(`/categories/${id}/rooms/${rid}/write`);
                    }
                }
            }, 5000);

            setLoading(false);
        };

        loadPost();
    }, [id, rid]);

    if (isAdmin === null) {
        return (<UseAnimations animation={loading} size={32} />);
    }
    else if (isAdmin === true) { 
        return (
            <div className="categories" >
                <>
                    {loadingg ? (
                        <UseAnimations animation={loading} size={32} />
                    ) : (
                        <div>
                            <div>
                                <p>Topic</p>
                                <TextField onChange={(e) => setTopic(e.target.value)} id="titleid" multiline color="darkpink" rows="1" style={{ width: "50%" }} defaultValue={ `${topic}` } />
                            </div>
                            <div style={{ marginTop: 30 }} >
                                <Grid container spacing={4}>
                                    <Grid size={6} style={{ display: "flex", justifyContent: "right", alignItems: "center" }} >
                                        <p style={{ margin: 10, fontSize: 20 }} >Time limit:</p>
                                            <Input onChange={(e) => setTimeLimit(e.target.value)} id="minutes" type="number" inputProps={{ min: 2, max: 20 }} color="darkpink" style={{ width: "20vh" }} defaultValue={ `${timeLimit}` } />
                                    </Grid>
                                    <Grid size={6} style={{ display: "flex", justifyContent: "left", alignItems: "center" }}>
                                            <p style={{ margin: 10, fontSize: 20 }} >Player limit:</p>
                                            <Input onChange={(e) => setNumPlayers(e.target.value)} id="players" type="number" inputProps={{ min: 2, max: 20 }} color="darkpink" style={{ width: "20vh" }} defaultValue={`${numPlayers}`} />
                                    </Grid>
                                </Grid>
                            </div>
    
                            <div style={{ margin: 20 }} >
                                <Button color="darkpinkwhitetext" variant="contained" onClick={Save} size="small" >Save</Button>
                            </div>
                
                            <div style={{ margin: 50 }} >
                                <Button color="pink" variant="contained" onClick={StartRound} size="large" >Start</Button>
                            </div>
                            {
                                relogin === true && (
                                    <ReloginModal onConfirm={Relogin} />
                                )
                            }
                            {
                                error != null && (
                                    <AlertModal text={`${error}`} onConfirm={() => setError(null)} />
                                )
                            }
                        </div>
                    )}
                </>
          </div>
    
      );
     } 
     else return(
          <div>
              <h2 style={{ marginTop: 40 }}>Wait until the next round starts...</h2>
          </div>
        );
    
}

export default RoomWaitingPage;