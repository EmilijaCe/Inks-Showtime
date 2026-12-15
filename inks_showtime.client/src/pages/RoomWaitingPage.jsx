import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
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
    const [loadingg, setLoading] = useState(true);
    const [room, setRoom] = useState([]);
    const [topic, setTopic] = useState("");
    const [numPlayers, setNumPlayers] = useState(1);
    const [timeLimit, setTimeLimit] = useState(10);
    const [relogin, setRelogin] = useState(false);
    const [error, setError] = useState(null);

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


    useEffect(() => {
        const loadPost = async () => {
            setLoading(true);

            const response = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}`);
            if (response.ok) {
                setRoom(await response.json());
            }

            setLoading(false);
        };

        loadPost();
    }, [id, rid]);

    return (
        <div className="categories" >
            <>
                {loadingg ? (
                    <UseAnimations animation={loading} size={32} />
                ) : (
                    <div>
                        <div>
                            <p>Topic</p>
                            <TextField onChange={(e) => setTopic(e.target.value)} id="titleid" multiline color="darkpink" rows="1" style={{ width: "50%" }} />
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
                            <Button color="pink" variant="contained" href={`/categories/${id}/rooms/${rid}/write`} size="large" >Start</Button>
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

export default RoomWaitingPage;