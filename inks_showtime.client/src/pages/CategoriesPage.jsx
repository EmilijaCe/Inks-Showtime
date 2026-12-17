import Button from '@mui/material/Button';
import { useState, useEffect } from 'react';
import React from 'react';
import UseAnimations from 'react-useanimations';
import loading from 'react-useanimations/lib/loading';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import DeleteModal from '@/pages/DeleteModal';
import Input from '@mui/material/Input';
import { serverURL } from '@/App.jsx';
import ReloginModal from "@/pages/ReloginModal.jsx";
import AlertModal from "@/pages/AlertModal.jsx";


function CategoriesPage() {
    const [loadingg, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [deleteCategoryId, setDeleteCategoryId] = useState(null);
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
    
    async function DeleteCategory() {
        if (deleteCategoryId != null) {
            const response = await fetch(`${serverURL}/api/categories/${deleteCategoryId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                },
                credentials: "include"
            });
            if (response.ok) {
                location.reload();
            }
            else setError("Failed to delete a category");
            setDeleteCategoryId(null);
        }
    }

    async function addCategory() {
        if (category != "") {
            const response = await fetch(`${serverURL}/api/categories`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": 'Bearer ' + window.sessionStorage.getItem("access_token")
                },
                credentials: "include",
                body: `{ "title": "${category}", "description": "${description}" }`
            });
            if (response.ok) {
                location.reload();
            }
            else setError("Failed to create a new category");
        }
    }

    function IsAdmin() {
        if (window.sessionStorage.getItem("access_token") != null) {
            var base64Url = window.sessionStorage.getItem("access_token").split('.')[1];
            var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));

            const role = JSON.parse(jsonPayload)["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
            if (role == "Administrator") return true;
            else return false;
        }
        else return false;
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

    useEffect(() => {
        const loadPost = async () => {
            setLoading(true);
            await LeaveRoom();

            const response = await fetch(`${serverURL}/api/categories`);
            setCategories(await response.json());

            setLoading(false);
        };

        loadPost();
    }, []);

    return (
        <>
            <div className="categories">
                <h1>Categories</h1>
                <div style={{ marginTop: 40 }} >
                    {loadingg ? (
                        <UseAnimations animation={loading} size={32} />
                    ) : (
                        <div>
                            {
                                categories.map((category) => (
                                    <div className="categories" >
                                        <Button key={`${category.id}`} color="darkpinkwhitetext" className="category-div" variant="contained" href={`/categories/${category.id}`} size="medium">
                                            {category.title}
                                        </Button>
                                        {IsAdmin() ? (
                                            <Button id={`${category.id}`} onClick={() => setDeleteCategoryId(category.id)} color="darkpink" variant="outlined" size="medium" style={{ margin: 10 }}
                                                    sx={{
                                                        display: {
                                                            xs: 'none',
                                                            sm: 'none',
                                                            md: 'inline-flex',
                                                        },
                                                    }}>
                                                delete
                                            </Button>
                                        ) : null
                                        }
                                    </div>
                                ))
                            }
                                { IsAdmin() ? (
                                    <div style={{ marginTop: 60 }} >
                                        <h2>Add new category</h2>
                                        <Grid container spacing={4} style={{ marginTop: 20 }} >
                                            <Grid size={6} style={{ display: "flex", justifyContent: "right" }} >
                                                <div style={{ width: "70%" }}>
                                                    <p>Title</p>
                                                    <Input onChange={(e) => setCategory(e.target.value)} multiline color="darkpink" rows="1" style={{ width: "100%", marginTop: 5 }} />
                                                </div>
                                            </Grid>
                                            <Grid size={6} style={{ display: "flex", justifyContent: "left" }}>
                                                <div style={{ width: "70%"}} >
                                                    <p>Description</p>
                                                    <TextField onChange={(e) => setDescription(e.target.value)} multiline color="darkpink" style={{ width: "100%", marginTop: 5 }} />
                                                </div>
                                            </Grid>
                                        </Grid>
                                        <div>
                                            <Button onClick={addCategory} color="pink" variant="contained" size="small" style={{ margin: 20 }} >
                                                Add category
                                            </Button>
                                        </div>
                                    </div>
                                ) : null
                            }
                        </div>
                    )}
                </div>
                {
                    deleteCategoryId != null && (
                        <DeleteModal text = {`Do you really want to delete selected category? (id: ${deleteCategoryId})`} onCancel={() => setDeleteCategoryId(null)} onConfirm={DeleteCategory} />
                    )
                }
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
        </>
  );
}

export default CategoriesPage;