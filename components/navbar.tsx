"use client"

import { Link, useLocation } from "react-router-dom"

export default function Navbar() {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold">Employee Dashboard</h1>
          </div>
          <div className="flex gap-8">
            <Link
              to="/"
              className={`px-4 py-2 rounded-md transition-colors ${
                isActive("/") ? "bg-primary-foreground text-primary" : "hover:bg-primary-foreground hover:text-primary"
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/add-employee"
              className={`px-4 py-2 rounded-md transition-colors ${
                isActive("/add-employee")
                  ? "bg-primary-foreground text-primary"
                  : "hover:bg-primary-foreground hover:text-primary"
              }`}
            >
              Employee Form
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
