import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { useNavigate } from 'react-router-dom'
import { serverURL } from '../App.jsx';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import * as React from 'react';
import {useEffect, useState} from "react";
import loading from 'react-useanimations/lib/loading';
import UseAnimations from "react-useanimations";

function MainHeader() {
    const navigate = useNavigate();
    const id = React.useId();
    const buttonId = `${id}-button`;
    const menuId = `${id}-menu`;
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const [loadingg, setLoading] = useState(false);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    const [categories, setCategories] = useState([]);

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

    async function LeaveRoom() {
        const response = await fetch(`${serverURL}/api/categories/0/rooms/leave`, {
            method: "PUT",
            headers: {
                "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
            },
            credentials: "include"
        });
    }
    

    async function Logout() {
        if (window.sessionStorage.getItem('access_token') == null || window.sessionStorage.getItem('access_token') == "") {
            navigate('/');
        }
        else {
            await LeaveRoom();
            const response = await fetch(`${serverURL}/api/logout`, {
                method: "POST",
                credentials: "include"
            });
            if (response.ok) {
                window.sessionStorage.setItem('access_token', "");
                navigate('/');
            }
            else alert("Logout unsuccessful");
        }
    }

    useEffect(() => {
        const loadPost = async () => {
            setLoading(true);
            const response = await fetch(`${serverURL}/api/categories`);
            if (response.ok) setCategories(await response.json());
            setLoading(false);
        };

        loadPost();
    }, []);


    return (
        <header>
            <Grid container>
                <Grid item size={6} >
                    <Box sx={{ m: 1, display: 'flex', justifyContent: 'flex-start', alignContent: 'center' }} >
                        <Button color="icon" variant="text" href="/categories" >
                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0.5" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" width="32" height="32">
                            <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z" />
                        </svg>
                        </Button>
                        <Button color="icon" variant="text" onClick={handleClick} id={buttonId} >
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="38" height="38"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>
                        </Button>
                        <Menu
                            id={menuId}
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleClose}
                            slotProps={{
                                list: {
                                    'aria-labelledby': buttonId,
                                },
                            }}
                        >
                            {
                                loadingg ? <MenuItem><UseAnimations animation={loading} size={32} /></MenuItem> : (
                                    categories.map((category) => (
                                        <MenuItem onClick={() => navigate(`/categories/${category.id}`)} >
                                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="32" height="32"><path fill="none" d="M0 0h24v24H0z"/><path d="m18.85 10.39 1.06-1.06c.78-.78.78-2.05 0-2.83L18.5 5.09c-.78-.78-2.05-.78-2.83 0l-1.06 1.06zm-5.66-2.83L4 16.76V21h4.24l9.19-9.19zM19 17.5c0 2.19-2.54 3.5-5 3.5-.55 0-1-.45-1-1s.45-1 1-1c1.54 0 3-.73 3-1.5 0-.47-.48-.87-1.23-1.2l1.48-1.48c1.07.63 1.75 1.47 1.75 2.68M4.58 13.35C3.61 12.79 3 12.06 3 11c0-1.8 1.89-2.63 3.56-3.36C7.59 7.18 9 6.56 9 6c0-.41-.78-1-2-1-1.26 0-1.8.61-1.83.64-.35.41-.98.46-1.4.12a.99.99 0 0 1-.15-1.38C3.73 4.24 4.76 3 7 3s4 1.32 4 3c0 1.87-1.93 2.72-3.64 3.47C6.42 9.88 5 10.5 5 11c0 .31.43.6 1.07.86z"/></svg> {category.title}</MenuItem>
                                    ))
                                )
                            }
                        </Menu>
                    </Box>
                </Grid>
                <Grid item size={6}>
                    <Box sx={{ m: 1, display: 'flex', justifyContent: 'flex-end', alignContent: 'center' }} >
                        <Button color="pink" variant="contained" onClick={Logout} >Log out</Button>
                    </Box>
                </Grid>
            </Grid>
        </header>
    )
}

export default MainHeader
