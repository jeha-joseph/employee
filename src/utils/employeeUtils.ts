// Employee data management utilities
export interface APIUser {
  id: number
  name: string
  email: string
}

export interface LocalEmployee {
  id: string
  name: string
  designation: string
  location: string
  salary: string
  email?: string // Optional for consistency with API data
  isLocal: true // Flag to identify local employees
}

export interface FormData {
  name: string
  designation: string
  location: string
  salary: string
}

// Generate a unique ID for local employees
export const generateId = (): string => {
  return `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Save employees to localStorage
export const saveEmployeesToStorage = (employees: LocalEmployee[]): void => {
  try {
    localStorage.setItem('localEmployees', JSON.stringify(employees))
  } catch (error) {
    console.error('Failed to save employees to localStorage:', error)
  }
}

// Load employees from localStorage
export const loadEmployeesFromStorage = (): LocalEmployee[] => {
  try {
    const stored = localStorage.getItem('localEmployees')
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Failed to load employees from localStorage:', error)
    return []
  }
}

// Convert form data to employee record
export const createEmployeeFromForm = (formData: FormData): LocalEmployee => {
  return {
    id: generateId(),
    name: formData.name,
    designation: formData.designation,
    location: formData.location,
    salary: formData.salary,
    email: `${formData.name.toLowerCase().replace(/\s+/g, '.')}@company.com`, // Generate email
    isLocal: true
  }
}