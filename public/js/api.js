
// STUDENTS
export async function createStudent(studentInfo) {
    const response = await fetch('/api/students', {
        method: 'POST',
        headers: {
            "Content-Type": 'application/json'
        },
        body: JSON.stringify(studentInfo)
    })

    if(!response.ok) {
        throw new Error("Error creating new student")
    }

    const result = await response.json()
    if(!result.success) {
        throw new Error(result.data)
    }

    return result.data
}
export async function fetchStudents() {
    const response = await fetch('/api/students', {
        headers: {
            "Content-Type": 'application/json'
        }
    })

    if(!response.ok) {
        throw new Error("Error fetching student")
    }

    const result = await response.json()
    if(!result.success) {
        throw new Error(result.data)
    }

    return result.data
}
export async function deleteStudent(id) {
    const response = await fetch(`/api/students/${id}`, {
        method: 'DELETE',
        headers: {
            "Content-Type": 'application/json'
        }
    })

    if(!response.ok) {
        throw new Error("Error deleting student")
    }

    const result = await response.json()
    if(!result.success) {
        throw new Error(result.data)
    }
}
export async function updateStudent(id, studentInfo) {
    const response = await fetch(`/api/students/${id}`, {
        method: 'PUT',
        headers: {
            "Content-Type": 'application/json'
        },
        body: JSON.stringify(studentInfo)
    })

    if(!response.ok) {
        throw new Error("Error updating student")
    }

    const result = await response.json()
    if(!result.success) {
        throw new Error(result.data)
    }
}
export async function fetchStudent(id) {
    const response = await fetch(`/api/students/${id}`, {
        headers: {
            "Content-Type": 'application/json'
        }
    })
    
    if(!response.ok) {
        throw new Error('Error fetching single task')
    }

    const result = await response.json()
    if(!result.success) {
        throw new Error(result.data)
    }

    return result.data
}