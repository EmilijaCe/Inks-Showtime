
import Header from './Header'

function MainLayout({ children }) {
    return (
        <div className="app">
            <Header />
            <main className="main-content">
                {children}
            </main>
        </div>
    )
}

export default MainLayout
