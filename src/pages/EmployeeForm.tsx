"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { 
  FormData, 
  LocalEmployee, 
  createEmployeeFromForm, 
  saveEmployeesToStorage, 
  loadEmployeesFromStorage 
} from "../utils/employeeUtils"

export default function EmployeeForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    designation: "",
    location: "",
    salary: "",
  })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [submittedData, setSubmittedData] = useState<LocalEmployee[]>([])

  // Load existing employees from localStorage on component mount
  useEffect(() => {
    const existingEmployees = loadEmployeesFromStorage()
    setSubmittedData(existingEmployees)
  }, [])

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.designation.trim()) newErrors.designation = "Designation is required"
    if (!formData.location.trim()) newErrors.location = "Location is required"
    if (!formData.salary.trim()) newErrors.salary = "Salary is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      const newEmployee = createEmployeeFromForm(formData)
      const updatedEmployees = [...submittedData, newEmployee]
      
      // Update state
      setSubmittedData(updatedEmployees)
      
      // Save to localStorage
      saveEmployeesToStorage(updatedEmployees)
      
      // Dispatch custom event to notify other components
      window.dispatchEvent(new CustomEvent('localEmployeeAdded'))
      
      // Reset form
      setFormData({
        name: "",
        designation: "",
        location: "",
        salary: "",
      })
    }
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text mb-3">
          Add New Employee
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Fill out the form below to add a new employee to your dashboard. All fields are required.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 shadow-lg animate-slide-in-right">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-card-foreground mb-2 flex items-center gap-2">
              <span className="text-2xl">👤</span>
              Employee Information
            </h3>
            <p className="text-sm text-muted-foreground">Please fill in all the required details</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group">
              <label htmlFor="name" className="block text-sm font-medium text-card-foreground mb-2 transition-colors group-focus-within:text-primary">
                <span className="flex items-center gap-2">
                  <span className="text-lg">🏷️</span>
                  Full Name
                </span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 backdrop-blur-sm ${
                  errors.name ? "border-destructive ring-2 ring-destructive/20" : "border-border hover:border-border/80"
                }`}
                placeholder="Enter full name (e.g., John Doe)"
              />
              {errors.name && <p className="text-destructive text-sm mt-1 flex items-center gap-1">
                <span className="text-xs">⚠️</span>
                {errors.name}
              </p>}
            </div>

            <div>
              <label htmlFor="designation" className="block text-sm font-medium text-card-foreground mb-2">
                Designation
              </label>
              <input
                type="text"
                id="designation"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
                  errors.designation ? "border-destructive" : "border-border"
                }`}
                placeholder="Enter designation"
              />
              {errors.designation && <p className="text-destructive text-sm mt-1">{errors.designation}</p>}
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-medium text-card-foreground mb-2">
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
                  errors.location ? "border-destructive" : "border-border"
                }`}
                placeholder="Enter location"
              />
              {errors.location && <p className="text-destructive text-sm mt-1">{errors.location}</p>}
            </div>

            <div>
              <label htmlFor="salary" className="block text-sm font-medium text-card-foreground mb-2">
                Salary
              </label>
              <input
                type="number"
                id="salary"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
                  errors.salary ? "border-destructive" : "border-border"
                }`}
                placeholder="Enter salary (e.g., 50000)"
                min="0"
              />
              {errors.salary && <p className="text-destructive text-sm mt-1">{errors.salary}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-3 rounded-xl font-semibold hover:from-primary/90 hover:to-primary/80 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <span className="text-lg">➕</span>
              Add Employee
            </button>
          </form>
        </div>

        {/* Submitted Data Section */}
        <div className="space-y-6 animate-slide-in-right" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">📋</span>
            <h3 className="text-xl font-semibold text-foreground">Added Employees</h3>
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
              {submittedData.length}
            </span>
          </div>
          {submittedData.length === 0 ? (
            <div className="bg-muted/30 border border-border/50 rounded-2xl p-12 text-center backdrop-blur-sm">
              <div className="text-6xl mb-4 opacity-50">📝</div>
              <p className="text-muted-foreground text-lg mb-2">No employees added yet</p>
              <p className="text-muted-foreground text-sm">Fill out the form to add your first employee</p>
            </div>
          ) : (
            <div className="space-y-4">
              {submittedData.map((employee) => (
                <div key={employee.id} className="bg-card border border-border rounded-lg p-4 shadow-sm">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-card-foreground">{employee.name}</h4>
                    <span className="text-xs text-muted-foreground bg-green-100 dark:bg-green-900 px-2 py-1 rounded">
                      Local
                    </span>
                  </div>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    {employee.email && (
                      <p>
                        <span className="font-medium">Email:</span> {employee.email}
                      </p>
                    )}
                    <p>
                      <span className="font-medium">Designation:</span> {employee.designation}
                    </p>
                    <p>
                      <span className="font-medium">Location:</span> {employee.location}
                    </p>
                    <p>
                      <span className="font-medium">Salary:</span> ${employee.salary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
