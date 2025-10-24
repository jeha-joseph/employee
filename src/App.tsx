import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import EmployeeForm from "./pages/EmployeeForm"

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
        <Navbar />
        <main className="transition-all duration-300 ease-in-out">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-employee" element={<EmployeeForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}
