
import MainHeader from './MainHeader'

function MainLayout({ children }) {
    return (
        <div className="app">
            <MainHeader />
            <main className="main-content">
                {children}
            </main>
        </div>
    )
}

export default MainLayout
