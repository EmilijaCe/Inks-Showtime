import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import UseAnimations from 'react-useanimations';
import loading from 'react-useanimations/lib/loading';
import { serverURL } from '../App.jsx';
import Radio from '@mui/material/Radio';
import AlertModal from "@/pages/AlertModal.jsx";
import ReloginModal from "@/pages/ReloginModal.jsx";


function RoomVotingPage() {
  const { id } = useParams();
  const { rid } = useParams();
  const [loadingg, setLoading] = useState(true);
  const [room, setRoom] = useState([]);
  const [texts, setTexts] = useState([]);
  const [error, setError] = useState(null);
  const [selectedValue, setSelectedValue] = React.useState(null);
  const [isAdmin, setIsAdmin] = useState(null);
  const [winner, setWinner] = useState(null);
  const [relogin, setRelogin] = useState(false);
  
  let previousTexts = null;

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

  async function FinishVoting() {
    const tid = selectedValue;
    if (tid == null) setError("Please select a text to vote for");
    else {
      const response = await fetch(`${serverURL}/api/categories/${id}/texts/${tid}/vote`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
        },
        credentials: "include"
      });
      if (response.ok) {
        setError("Voted!");
        
      }
      else setError("Failed to vote");
    }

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
            setRoom(await response.json());
            const response2 = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}/texts`);
            if (response2.ok) {
              const t = await response2.json()
              setTexts(t);
              previousTexts = t;
              IsAdmin();
            }
            else setError("Failed to get texts info");
          }
          else setError("Failed to get room info");
        }
      }
      else setRelogin(true);

      let timer = setInterval(async function () {
        const response4 = await fetch(`${serverURL}/api/categories/${id}/rooms/${rid}/texts`);
        if (response4.ok) {
          const textscurrent = await response4.json();
          if (previousTexts !== null  && textscurrent.length !== previousTexts.length) {
            for (let i = 0; i < previousTexts.length; i++) {
              if (textscurrent[i] === undefined || textscurrent[i].id !== previousTexts[i].id) {
                setWinner(previousTexts[i]);
              }
            }
          }
          previousTexts = textscurrent;
          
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
                    <h1>Topic: {room.currentTopic}</h1>
                  </div>
                  <Grid container spacing={1} style={{marginBottom: 40, marginTop: 30 }} >
                    <Grid size={12}>
                      <div className="room-grid">
                        {texts.map((text) => (
                            <div>
                              <p style={{ fontSize: 14 }} >Author: {text.userName}</p>
                              <TextField readonly multiline color="darkpink" className="readonlyTextField" style={{ width: "100%" }} value={`${text.title}\n\n${text.text}`} variant="filled" />
                              <Radio color="darkpink" checked={selectedValue === text.id} onChange={() => setSelectedValue(text.id)} />
                            </div>
                        ))
                        }
                      </div>
                    </Grid>
                  </Grid>

                  <div style={{ margin: 20 }} >
                    <Button color="darkpinkwhitetext" variant="contained" onClick={FinishVoting} size="small" >Vote</Button>
                  </div>

                  { winner !== null && (
                  <div>
                    <h2>The winner of this round is {winner.userName}</h2>
                    <Button color="darkpinkwhitetext" variant="contained" href={`/categories/${id}`} size="small" >Exit room</Button>
                  </div>
                      )}

                </div>
            )}
          </>
          {
              error != null && (
                  <AlertModal text={`${error}`} onConfirm={() => setError(null)} />
              )
          }
          {
              relogin === true && (
                  <ReloginModal onConfirm={Relogin} />
              )
          }
        </div>
    );
  }
  else {
    return (
        <div className="categories">
          
          {
            winner == null ? (
                <h2>Wait for voting results...</h2>
              ) : (
                  <div>
                    <h2>The winner of this round is {winner.userName}</h2>
                    <Button color="darkpinkwhitetext" variant="contained" href={`/categories/${id}`} size="small" >Exit room</Button>
                  </div>
              ) 
          }
          {
              relogin === true && (
                  <ReloginModal onConfirm={Relogin} />
              )
          }
        </div>
    );
  }
  
}

export default RoomVotingPage;