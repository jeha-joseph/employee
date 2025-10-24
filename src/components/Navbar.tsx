import { Link, useLocation } from "react-router-dom"

export default function Navbar() {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="bg-primary/95 backdrop-blur-md text-primary-foreground shadow-lg border-b border-primary-foreground/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center group">
            <div className="w-8 h-8 bg-primary-foreground text-primary rounded-lg flex items-center justify-center mr-3 transition-transform group-hover:scale-110">
              <span className="font-bold text-sm">ED</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-foreground to-primary-foreground/80 bg-clip-text">
              Employee Dashboard
            </h1>
          </div>
          <div className="flex gap-2">
            <Link
              to="/"
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 ${
                isActive("/") 
                  ? "bg-primary-foreground text-primary shadow-md" 
                  : "hover:bg-primary-foreground/10 hover:shadow-sm backdrop-blur-sm"
              }`}
            >
              🏠 Home
            </Link>
            <Link
              to="/add-employee"
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 ${
                isActive("/add-employee")
                  ? "bg-primary-foreground text-primary shadow-md"
                  : "hover:bg-primary-foreground/10 hover:shadow-sm backdrop-blur-sm"
              }`}
            >
              ➕ Add Employee
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
