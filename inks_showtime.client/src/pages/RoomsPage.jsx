import { useParams, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import React, { useState, useEffect } from 'react';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import UseAnimations from 'react-useanimations';
import loading from 'react-useanimations/lib/loading';
import { serverURL } from '../App.jsx';
import ReloginModal from "@/pages/ReloginModal.jsx";
import AlertModal from "@/pages/AlertModal.jsx";
import DeleteModal from "@/pages/DeleteModal.jsx";

function RoomsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loadingg, setLoading] = useState(false);
    const [category, setCategory] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [textsComments, setTextsComments] = useState([]);
    const [comment, setComment] = useState("");
    const [relogin, setRelogin] = useState(false);
    const [error, setError] = useState(null);
    const [description, setDescription] = useState(null);
    const [deleteTextId, setDeleteTextId] = useState(null);
    const [deleteCommentId, setDeleteCommentId] = useState(null);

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

    function IsAdmin() {
        if (window.sessionStorage.getItem("access_token") != null) {
            var base64Url = window.sessionStorage.getItem("access_token").split('.')[1];
            var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));

            const role = JSON.parse(jsonPayload)["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
            if (role === "Administrator") return true;
            else return false;
        }
        else return false;
    }

    async function PostComment(textId) {
        if (comment != "") {
            const response = await fetch(`${serverURL}/api/categories/${id}/texts/${textId}/comments`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                },
                credentials: "include",
                body: `{ "commentText": "${comment}", "authorUser": "simpleuser" }`
            });
            if (response.ok) {
                location.reload();
            }
            else setError("Nepavyko");
        }
    }
    async function DeleteText() {
        if (deleteTextId != null) {
            const response = await fetch(`${serverURL}/api/categories/${id}/texts/${deleteTextId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                },
                credentials: "include"
            });
            if (response.ok) {
                location.reload();
            }
            else setError("Failed to delete a text");
            setDeleteTextId(null);
        }
    }

    async function DeleteComment() {
        if (deleteCommentId != null) {
            const response = await fetch(`${serverURL}/api/categories/${id}/texts/${deleteCommentId[0]}/comments/${deleteCommentId[1]}`, {
                method: "DELETE",
                headers: {
                    "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                },
                credentials: "include"
            });
            if (response.ok) {
                location.reload();
            }
            else setError("Failed to delete a comment");
            setDeleteCommentId(null);
        }
    }

    async function EnterRoom(roomId) {
        const currentRoom = rooms.find(room => room.id === roomId);
        if (currentRoom != null && currentRoom.status !== "Waiting") {
            setError("Round has already started");
        }
        else if (currentRoom == null || (currentRoom.users.length + 1 <= currentRoom.maxNumUsers)) {
            const response = await fetch(`${serverURL}/api/categories/${id}/rooms/${roomId}/enter`, {
                method: "PUT",
                headers: {
                    "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                },
                credentials: "include"
            });
            if (response.ok) {
                navigate(`/categories/${id}/rooms/${roomId}/wait`);
            }
            else setError("Failed to enter a room");
        }
        else setError("Room is full");

    }

    async function LeaveRoom() {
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
                const response = await fetch(`${serverURL}/api/categories/0/rooms/leave`, {
                    method: "PUT",
                    headers: {
                        "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                    },
                    credentials: "include"
                });
                if (!response.ok) {
                    setError("Failed to leave a room");
                }
            }
        }
    }

    function showComments(textid) {
        var comments = document.getElementById(`${textid}`);
        if (comments.style.display == "block") comments.style.display = "none";
        else comments.style.display = "block";
    }

    async function CreateRoom() {
        const response = await fetch(`${serverURL}/api/categories/${id}/rooms`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
            },
            credentials: "include"
        });
        if (response.ok) {
            const room = await response.json();
            const response2 = await fetch(`${serverURL}/api/categories/${id}/rooms`);
            if (response2.ok) {
                setRooms(await response2.json());
            }
            // EnterRoom(room.id);
            navigate(`/categories/${id}/rooms/${room.id}/wait`);
        }
        else setError("Failed to create a new room");
    }
    
    async function UpdateCategory() {
        const response = await fetch(`${serverURL}/api/categories/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
            },
            credentials: "include",
            body: `{ "description": "${description}" }`
        });
        if (response.ok) {
            window.location.reload();
        }
        else setError("Failed to update description");
    }

    useEffect(() => {
        const loadPost = async () => {
            setLoading(true);

            await LeaveRoom();

            const response = await fetch(`${serverURL}/api/categories/${id}`);
            if (response.ok) {
                const cat = await response.json();
                setCategory(cat);
                setDescription(cat.description);
            }

            const response2 = await fetch(`${serverURL}/api/categories/${id}/rooms`);
            if (response2.ok) {
               setRooms(await response2.json());
            }

            const response3 = await fetch(`${serverURL}/api/categories/${id}/texts/comments`);
            if (response3.ok) {
                setTextsComments(await response3.json());
            }

            let timer = setInterval(async function () {
                const response4 = await fetch(`${serverURL}/api/categories/${id}/rooms`);
                if (response4.ok) {
                    const r = await response4.json();
                    setRooms(r);
                }
            }, 5000);

            setLoading(false);
        };

        loadPost();
    }, [id]);

    return (
        <>
            <div className="categories">
                <div style={{ marginTop: 40 }} >
                    {loadingg ? (
                        <UseAnimations animation={loading} size={32} />
                    ) : (
                        <div style={{ marginTop: 50, marginRight: 20 }}>
                                <h1>{category.title}</h1>
                            { IsAdmin() ? (
                                <div>
                                    <TextField value={`${description}`} style={{ verticalAlign: 'center', width: "50%" }} onChange={(e) => setDescription(e.target.value)}/>
                                    <Button onClick={UpdateCategory} color="pink" variant="contained" size="small" style={{ margin: 20, verticalAlign: 'center' }} >
                                        Update description
                                    </Button>
                                </div>
                                
                            ) : (
                                <h2 style={{ fontSize: 18 }} >{category.description}</h2>
                            ) }
                                
                                <Grid container spacing={2} style={{marginBottom: 40, marginTop: 30 }} >
                                    <Grid size={8}>
                                        <h2>Open rooms</h2>
                                        <Button onClick={CreateRoom} color="pink" className="category-div" variant="contained" size="small" style={{ width: "200px", margin: 10 }}>
                                            Create new room
                                        </Button>
                                    <div className="room-grid">
                                    {rooms.map((room) => (
                                        room.users.length !== 0 && (
                                        <div>
                                            <Button onClick={() => EnterRoom(room.id) } style={{width: "100%"}} key={`${room.id}`} color="darkpinkwhitetext" className="category-div" variant="contained" size="medium">
                                                <svg stroke="currentColor" fill="currentColor" stroke-width="0" aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd" /></svg>
                                                {room.users.length}/{room.maxNumUsers}
                                            </Button>
                                        </div>)
                                    ))
                                        }
                                    </div>
                                </Grid>
                                <Grid size={4}>
                                        <div >
                                            <h2>Best texts</h2>
                                            {textsComments.map((text) => (
                                                text.currentRoomId == null && (
                                                <div>
                                                    <div style={{ marginTop: 20 }} >
                                                        <p style={{ fontSize: 14 }} >Author: {text.username}</p>
                                                        <TextField readonly multiline color="darkpink" className="readonlyTextField" style={{ width: "100%" }} value={`${text.title}\n\n${text.text}`} variant="filled" />
                                                    </div>
                                                    <div>
                                                        { IsAdmin() ? (
                                                            <Button onClick={() => setDeleteTextId(text.textId)} color="darkpinkwhitetext" className="category-div" variant="contained" size="small" style={{ width: "100%" }}>
                                                                Delete
                                                            </Button>
                                                        ) : null}
                                                        <Button onClick={() => showComments(text.textId)} color="darkpinkwhitetext" className="category-div" variant="outlined" size="small" style={{ width: "100%" }}>
                                                            Show comments
                                                        </Button>
                                                    </div>
                                                    <div className="commentBlock" id={`${text.textId}`} style={{ display: "none" }} >
                                                        <div style={{ marginTop: 10 }}>
                                                            <p>Write a comment</p>
                                                            <TextField onChange={(e) => setComment(e.target.value) } multiline color="darkpink" style={{ width: "100%" }} />
                                                            <Button onClick={() => PostComment(text.textId)} color="darkpinkwhitetext" className="category-div" variant="contained" size="small" style={{ width: "5vh", marginTop: 10 }}>
                                                                Post
                                                            </Button>
                                                        </div>
                                                        {text.comments.map((comment) => (
                                                            <div style={{ marginTop: 20 }} >
                                                                <p>{comment.creationDate.substring(0, 10)} {comment.creationDate.substring(11, 16)} UTC</p>
                                                                <TextField readonly multiline color="darkpink" className="readonlyTextFieldComment" style={{ width: "100%" }} value={`${comment.commentText}`} variant="filled" />
                                                                { IsAdmin() ? (
                                                                    <Button onClick={() => setDeleteCommentId([text.textId, comment.id])} color="darkpinkwhitetext" className="category-div" variant="contained" size="small" style={{ width: "100%" }}>
                                                                        Delete
                                                                    </Button>
                                                                ) : null}
                                                            </div>
                                                        ))
                                                        }
                                                    </div>
                                                </div>)
                                            ))
                                            }
                                    </div>
                                </Grid>
                            </Grid>
                        </div>
                    )}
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
                {
                    deleteTextId != null && (
                        <DeleteModal text = {`Do you really want to delete selected text? (id: ${deleteTextId})`} onCancel={() => setDeleteTextId(null)} onConfirm={DeleteText} />
                    )
                }
                {
                    deleteCommentId != null && (
                        <DeleteModal text = {`Do you really want to delete selected comment? (id: ${deleteCommentId[1]})`} onCancel={() => setDeleteCommentId(null)} onConfirm={DeleteComment} />
                    )
                }
            </div>
        </>
    );
}

export default RoomsPage;