import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { serverURL } from '../App.jsx';
import AlertModal from "@/pages/AlertModal.jsx";
import UseAnimations from "react-useanimations";
import loading from "react-useanimations/lib/loading";
import ReloginModal from "@/pages/ReloginModal.jsx";

function RoomWritingPage() {
    const { id } = useParams();
    const { rid } = useParams();
    const navigate = useNavigate();
    const [loadingg, setLoading] = useState(true);
    const [room, setRoom] = useState([]);
    const [time, setTime] = useState(new Date());
    const [title, setTitle] = useState("Title");
    const [text, setText] = useState("Text");
    const [error, setError] = useState(null);
    const [isAdmin, setIsAdmin] = useState(null);
    const [relogin, setRelogin] = useState(false);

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
            setIsAdmin(await response.json());
        }
    }

    async function UpdateText() {
        if (window.sessionStorage.getItem("textId") != null && window.sessionStorage.getItem("textId") !== "") {
            const tid = window.sessionStorage.getItem("textId");
            const response = await fetch(`${serverURL}/api/categories/${id}/texts/${tid}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                },
                credentials: "include",
                body: `{ "title": "${title}", "text": "${text}", "currentRoomId": ${rid} }`
            });
            if (response.ok) setError("Text saved");
            else setError("Failed to save text");
        }
        else {
            const response = await fetch(`${serverURL}/api/categories/${id}/texts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                },
                credentials: "include",
                body: `{ "title": "${title}", "text": "${text}", "currentRoomId": ${rid} }`
            });
            if (response.ok) {
                const text = await response.json();
                window.sessionStorage.setItem("textId", text.id);
                setError("Text saved");
            }
            else setError("Failed to save text");
        }
    }
    

    useEffect(() => {
        const date = new Date();
        const SetTimeOut = async () => {
            if (room.timeLimitMins != null) {
                setTime(new Date(date.getTime() + room.timeLimitMins * 60000));
                setTimeout(async () => {
                    window.sessionStorage.setItem("textId", "");
                    const response = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}`, {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                            "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                        },
                        credentials: "include",
                        body: `{ "maxNumUsers": 10, "timeLimitMins": 10, "status": "Voting", "currentTopic": "" }`
                    });
                }, parseInt(room.timeLimitMins) * 60000);
            }
        };

        SetTimeOut();
    }, [id, rid, navigate, room.timeLimitMins]);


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
                        const r = await response.json();
                        setRoom(r);
                        const date = new Date();
                        setTime(new Date(date.getTime() + r.timeLimitMins * 60000));
                        IsAdmin();
                    }
                }
            }
            else setRelogin(true);

            let timer = setInterval(async function () {
                const response4 = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}`);
                if (response4.ok) {
                    const roominfo = await response4.json();
                    if (roominfo.status === "Voting") {
                        navigate(`/categories/${id}/rooms/${rid}/vote`);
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
    else if (isAdmin === false) {
        return (
            <>
            {loadingg ? (
                <UseAnimations animation={loading} size={32} />
            ) : (
                <div className="categories">
                    <div style={{marginTop: 40}}>
                        <div>
                            <h1>Topic: {room.currentTopic}</h1>
                            <h4>Time ends
                                at: {time.getHours()}:{time.getMinutes() < 10 ? ("0" + time.getMinutes()) : (time.getMinutes())}</h4>
                            <TextField id="titleid" multiline color="darkpink" rows="1" style={{width: "50%"}}
                                       defaultValue={`${title}`} onChange={(e) => setTitle(e.target.value)}/>
                            <TextField id="textid" multiline color="darkpink" rows="18"
                                       style={{width: "70%", height: "100%", marginTop: 20, marginBottom: 30}}
                                       defaultValue={`${text}`} onChange={(e) => setText(e.target.value)}/>
                            <div style={{marginBottom: 20}}>
                                <Button color="pink" variant="contained" onClick={UpdateText}>Submit</Button>
                            </div>
                        </div>
                    </div>
                    {
                        error != null && (
                            <AlertModal text={`${error}`} onConfirm={() => setError(null)}/>
                        )
                    }
                    {
                        relogin === true && (
                            <ReloginModal onConfirm={Relogin} />
                        )
                    }
                </div>
                )}
            </>
        );
    }
    else {
        return (
            <div className="categories">
                <h2>Wait until round finishes...</h2>
                <h4>Time ends at: {time.getHours()}:{time.getMinutes() < 10 ? ("0" + time.getMinutes()) : (time.getMinutes())}</h4>
            </div>
        );
    }
}

export default RoomWritingPage;