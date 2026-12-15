import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { serverURL } from '../App.jsx';
import AlertModal from "@/pages/AlertModal.jsx";

function RoomWritingPage() {
    const { id } = useParams();
    const { rid } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [room, setRoom] = useState([]);
    const [time, setTime] = useState(new Date());
    const [title, setTitle] = useState("Title");
    const [text, setText] = useState("Text");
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

    async function UpdateText() {
        if (window.sessionStorage.getItem("textId") != null && window.sessionStorage.getItem("textId") != "") {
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
            // eslint-disable-next-line react-hooks/immutability
            window.sessionStorage.setItem("textId", text.id);
        }
    }

}

    useEffect(() => {
        const date = new Date();
        const SetTimeOut = async () => {
            if (room.timeLimitMins != null) {
                setTime(new Date(date.getTime() + room.timeLimitMins * 60000));
                setTimeout(() => {
                    window.sessionStorage.setItem("textId", "");
                    navigate(`/categories/${id}/rooms/${rid}/wait`);
                }, parseInt(room.timeLimitMins) * 60000);
            }
        };

        SetTimeOut();
    }, [id, rid, navigate, room.timeLimitMins]);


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
      <>
          <div className="categories">
              <div style={{ marginTop: 40 }} >
                  {loading ? (
                      <h4>Loading...</h4>
                  ) : (
                          <div>
                              <h1>Topic: {room.currentTopic}</h1>
                              <h4>Time ends at: {time.getHours()}:{time.getMinutes() < 10 ? ("0" + time.getMinutes()) : (time.getMinutes())}</h4>
                              <TextField id="titleid" multiline color="darkpink" rows="1" style={{ width: "50%" }} defaultValue={`${title}`} onChange={(e) => setTitle(e.target.value)} />
                              <TextField id="textid" multiline color="darkpink" rows="18" style={{ width: "70%", height: "100%", marginTop: 20, marginBottom: 30 }} defaultValue={`${text}`} onChange={(e) => setText(e.target.value)} />
                              <div style={{marginBottom: 20}} >
                                  <Button color="pink" variant="contained" onClick={UpdateText} >Submit</Button>
                              </div>
                          </div>
                  )}
                </div>
              {
                  error != null && (
                      <AlertModal text={`${error}`} onConfirm={() => setError(null)} />
                  )
              }
          </div>
      </>
  );
}

export default RoomWritingPage;