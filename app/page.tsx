"use client"

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "@/components/navbar"
import Dashboard from "@/components/dashboard"
import EmployeeForm from "@/components/employee-form"

export default function Page() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add-employee" element={<EmployeeForm />} />
        </Routes>
      </div>
    </Router>
  )
}
