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
                                    // const response = await fetch(`${serverURL}/api/categories`);
                                    // // if (response.ok) setCategories(await response.json());
                                    // categories = await response.json();
                                    categories.map((category) => (
                                        <MenuItem onClick={() => navigate(`/categories/${category.id}`)} >{category.title}</MenuItem>
                                    ))
                                )
                            }
                        </Menu>
                    </Box>
                </Grid>
                <Grid item size={6}>
                    <Box sx={{ m: 1, display: 'flex', justifyContent: 'flex-end', alignContent: 'center' }} >
                        {/*{IsAdmin() ? (*/}
                        {/*    <Button color="pink" variant="contained" style={{ marginRight: 10 }} >*/}
                        {/*        Admin page*/}
                        {/*    </Button>*/}
                        {/*) : (null)*/}
                        {/*}*/}
                        <Button color="pink" variant="contained" onClick={Logout} >Log out</Button>
                    </Box>
                </Grid>
            </Grid>
        </header>
    )
}

export default MainHeader
