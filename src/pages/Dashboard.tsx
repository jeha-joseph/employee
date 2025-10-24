"use client"

import { useState, useEffect } from "react"
import { APIUser, LocalEmployee, loadEmployeesFromStorage } from "../utils/employeeUtils"

type ViewMode = 'card' | 'table' | 'list'

// Combined user type for display
interface DisplayUser {
  id: string | number
  name: string
  email: string
  designation?: string
  location?: string
  salary?: string
  isLocal?: boolean
}

export default function Dashboard() {
  const [apiUsers, setApiUsers] = useState<APIUser[]>([])
  const [localEmployees, setLocalEmployees] = useState<LocalEmployee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('card')

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        // Fetch API users
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        if (!response.ok) throw new Error("Failed to fetch users")
        const apiData = await response.json()
        setApiUsers(apiData)
        
        // Load local employees
        const localData = loadEmployeesFromStorage()
        setLocalEmployees(localData)
        
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
        setApiUsers([])
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    
    // Listen for storage changes to update local employees when new ones are added
    const handleStorageChange = () => {
      const updatedLocalEmployees = loadEmployeesFromStorage()
      setLocalEmployees(updatedLocalEmployees)
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    // Also listen for custom events from the same tab
    window.addEventListener('localEmployeeAdded', handleStorageChange)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('localEmployeeAdded', handleStorageChange)
    }
  }, [])

  // Combine API users and local employees for display
  const allUsers: DisplayUser[] = [
    // API users
    ...apiUsers.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      isLocal: false
    })),
    // Local employees
    ...localEmployees.map(emp => ({
      id: emp.id,
      name: emp.name,
      email: emp.email || `${emp.name.toLowerCase().replace(/\s+/g, '.')}@company.com`,
      designation: emp.designation,
      location: emp.location,
      salary: emp.salary,
      isLocal: true
    }))
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-muted-foreground">Loading employees...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-destructive/10 border border-destructive text-destructive px-6 py-4 rounded-lg">
          <p>Error: {error}</p>
        </div>
      </div>
    )
  }

  const renderCardView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {allUsers.map((user, index) => (
        <div
          key={user.id}
          className="group bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl p-6 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 animate-fade-in-up"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg shadow-md group-hover:shadow-lg transition-all duration-300">
                {user.name.charAt(0)}
              </div>
              {user.isLocal && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-card flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-sm text-muted-foreground font-mono">#{user.id}</span>
              {user.isLocal && (
                <span className="text-xs bg-gradient-to-r from-green-100 to-green-200 dark:from-green-900 dark:to-green-800 text-green-800 dark:text-green-200 px-3 py-1 rounded-full font-medium shadow-sm">
                  Local Employee
                </span>
              )}
            </div>
          </div>
          <h3 className="text-lg font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
            {user.name}
          </h3>
          <p className="text-sm text-muted-foreground break-all mb-3 flex items-center gap-2">
            <span className="text-xs">📧</span>
            {user.email}
          </p>
          {user.designation && (
            <div className="mt-3 pt-3 border-t border-border/50 space-y-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="text-xs">💼</span>
                <span className="font-medium text-foreground">{user.designation}</span>
              </div>
              {user.location && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="text-xs">📍</span>
                  <span>{user.location}</span>
                </div>
              )}
              {user.salary && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-xs">💰</span>
                  <span className="font-bold text-green-600 dark:text-green-400">${user.salary}</span>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )

  const renderTableView = () => (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
      <table className="w-full">
        <thead className="bg-muted">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              ID
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Email
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {allUsers.map((user) => (
            <tr key={user.id} className="hover:bg-muted/50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                <div className="flex items-center gap-2">
                  {user.id}
                  {user.isLocal && (
                    <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">
                      Local
                    </span>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                <div>
                  <div className="font-medium">{user.name}</div>
                  {user.designation && (
                    <div className="text-xs text-muted-foreground">{user.designation}</div>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground break-all">
                <div>
                  <div>{user.email}</div>
                  {user.location && (
                    <div className="text-xs">{user.location}</div>
                  )}
                  {user.salary && (
                    <div className="text-xs font-medium text-green-600">${user.salary}</div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const renderListView = () => (
    <div className="space-y-4">
      {allUsers.map((user) => (
        <div
          key={user.id}
          className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-semibold text-card-foreground">{user.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">ID: {user.id}</span>
                  {user.isLocal && (
                    <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">
                      Local
                    </span>
                  )}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{user.email}</p>
                {user.designation && (
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span><span className="font-medium">Role:</span> {user.designation}</span>
                    {user.location && <span><span className="font-medium">Location:</span> {user.location}</span>}
                    {user.salary && <span className="text-green-600 font-medium">Salary: ${user.salary}</span>}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div className="mb-4 sm:mb-0">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text mb-2">
            Employee Dashboard
          </h2>
          <p className="text-muted-foreground">
            Showing {allUsers.length} employees ({apiUsers.length} from API, {localEmployees.length} local)
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground hidden sm:block">View:</span>
          <div className="flex items-center gap-1 bg-muted/50 backdrop-blur-sm p-1 rounded-xl border border-border/50">
            <button
              onClick={() => setViewMode('card')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                viewMode === 'card'
                  ? 'bg-background text-foreground shadow-md border border-border/50'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              }`}
            >
              🃏 Cards
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                viewMode === 'table'
                  ? 'bg-background text-foreground shadow-md border border-border/50'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              }`}
            >
              📊 Table
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                viewMode === 'list'
                  ? 'bg-background text-foreground shadow-md border border-border/50'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
              }`}
            >
              📋 List
            </button>
          </div>
        </div>
      </div>

      <div className="transition-all duration-500 ease-in-out">
        {viewMode === 'card' && renderCardView()}
        {viewMode === 'table' && renderTableView()}
        {viewMode === 'list' && renderListView()}
      </div>
    </main>
  )
}
