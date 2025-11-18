import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Upload from "./pages/Upload"
import Library from "./pages/Library"
import Login from "./pages/Login"
import Register from "./pages/Register"
import "./App.css"

function AppContent() {
  const location = useLocation()
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register"

  return (
    <div className="app-container">
      {!isAuthPage && <Navbar />}
      <main className={`main-content ${isAuthPage ? "auth-page" : ""}`}>
        <Routes>
          <Route path="/" element={<Library />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/library" element={<Library />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
