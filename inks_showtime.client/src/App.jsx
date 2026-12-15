import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { createTheme, ThemeProvider } from '@mui/material/styles'

import MainLayout from './pages/MainLayout'
import StartPage from './pages/StartPage'
import CategoriesPage from './pages/CategoriesPage'
import RoomsPage from './pages/RoomsPage'
import RoomWaitingPage from './pages/RoomWaitingPage'
import LoginPage from './pages/LoginPage'
import RegistrationPage from './pages/RegistrationPage'
import StartLayout from './pages/StartLayout'
import RoomWritingPage from './pages/RoomWritingPage'
import RoomVotingPage from './pages/RoomVotingPage'

import './App.css'

export const clientURL = "https://localhost:61636";
export const serverURL = "https://localhost:5294";

const theme = createTheme({
    palette: {
        pink: {
            main: '#ECC5C6',
            secondary: '#ECC5C6',
            contrastText: '#ba575a'
        },
        darkpink: {
            main: '#ce6f72',
            contrastText: '#aa3438'
        },
        semidarkpink: {
            main: '#e09d9f',
            contrastText: '#aa3438'
        },
        darkpinkwhitetext: {
            main: '#ce6f72',
            contrastText: '#ffffff'
        },
        icon: {
            main: '#ba575a'
        }
    }
});

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <ThemeProvider theme={theme}>
                            <StartLayout>
                                <StartPage />
                            </StartLayout>
                        </ThemeProvider>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <ThemeProvider theme={theme}>
                            <StartLayout>
                                <LoginPage />
                            </StartLayout>
                        </ThemeProvider>
                    }
                />

                <Route
                    path="/register"
                    element={
                        <ThemeProvider theme={theme}>
                            <StartLayout>
                                <RegistrationPage />
                            </StartLayout>
                        </ThemeProvider>
                    }
                />

                <Route
                    path="/categories"
                    element={
                        <ThemeProvider theme={theme}>
                            <MainLayout>
                                <CategoriesPage />
                            </MainLayout>
                        </ThemeProvider>
                    }
                />

                <Route
                    path="/categories/:id"
                    element={
                        <ThemeProvider theme={theme}>
                            <MainLayout>
                                <RoomsPage />
                            </MainLayout>
                        </ThemeProvider>
                    }
                />

                <Route
                    path="/categories/:id/rooms/:rid/wait"
                    element={
                        <ThemeProvider theme={theme}>
                            <MainLayout>
                                <RoomWaitingPage />
                            </MainLayout>
                        </ThemeProvider>
                    }
                />

                <Route
                    path="/categories/:id/rooms/:rid/write"
                    element={
                        <ThemeProvider theme={theme}>
                            <MainLayout>
                                <RoomWritingPage />
                            </MainLayout>
                        </ThemeProvider>
                    }
                />

                <Route
                    path="/categories/:id/rooms/:rid/vote"
                    element={
                        <ThemeProvider theme={theme}>
                            <MainLayout>
                                <RoomVotingPage />
                            </MainLayout>
                        </ThemeProvider>
                    }
                />

            </Routes>
        </BrowserRouter>
    )
}

export default App