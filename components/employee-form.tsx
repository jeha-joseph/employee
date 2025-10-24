"use client"

import type React from "react"

import { useState } from "react"

interface FormData {
  name: string
  designation: string
  location: string
  salary: string
}

interface SubmittedData extends FormData {
  id: string
}

export default function EmployeeForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    designation: "",
    location: "",
    salary: "",
  })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [submittedData, setSubmittedData] = useState<SubmittedData[]>([])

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
      setSubmittedData((prev) => [
        ...prev,
        {
          ...formData,
          id: Date.now().toString(),
        },
      ])
      setFormData({
        name: "",
        designation: "",
        location: "",
        salary: "",
      })
    }
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-bold mb-8 text-foreground">Add New Employee</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-card-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
                  errors.name ? "border-destructive" : "border-border"
                }`}
                placeholder="Enter employee name"
              />
              {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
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
                type="text"
                id="salary"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
                  errors.salary ? "border-destructive" : "border-border"
                }`}
                placeholder="Enter salary"
              />
              {errors.salary && <p className="text-destructive text-sm mt-1">{errors.salary}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Add Employee
            </button>
          </form>
        </div>

        {/* Submitted Data Section */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground">Submitted Employees</h3>
          {submittedData.length === 0 ? (
            <div className="bg-muted/50 border border-border rounded-lg p-8 text-center">
              <p className="text-muted-foreground">No employees added yet. Fill the form to add one.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {submittedData.map((employee) => (
                <div key={employee.id} className="bg-card border border-border rounded-lg p-4 shadow-sm">
                  <h4 className="font-semibold text-card-foreground mb-2">{employee.name}</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>
                      <span className="font-medium">Designation:</span> {employee.designation}
                    </p>
                    <p>
                      <span className="font-medium">Location:</span> {employee.location}
                    </p>
                    <p>
                      <span className="font-medium">Salary:</span> {employee.salary}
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
