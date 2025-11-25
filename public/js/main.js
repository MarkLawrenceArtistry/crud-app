import * as api from './api.js'
import * as render from './render.js'

document.addEventListener('DOMContentLoaded', () => {
    

    // FOR DECLARING
    const studentForm = document.querySelector('#student-form')
    const editStudentForm = document.querySelector('#edit-student-form')
    const studentDivContainer = document.querySelector('#student-list')

    let currentStudentID;



    // FOR RENDERING
    async function loadStudents() {
        try {
            const result = await api.fetchStudents()
            render.renderStudents(result, studentDivContainer)
        } catch(err) {
            console.error(err)
        }
    }

    // FOR CREATING
    if(studentForm) {
        studentForm.addEventListener('submit', async (e) => {
            e.preventDefault()

            const newStudent = {
                name: document.querySelector('#full-name').value.trim(),
                age: document.querySelector('#age').value.trim()
            }

            try {
                await api.createStudent(newStudent)
                alert('Created student successfully!')
                studentForm.reset()
            } catch(err) {
                console.error(err)
            }

            loadStudents()
        })
    }

    // FOR UPDATING
    if(editStudentForm) {
        editStudentForm.addEventListener('submit', async (e) => {
            e.preventDefault()

            const studentInfo = {
                name: document.querySelector('#edit-full-name').value.trim(),
                age: document.querySelector('#edit-age').value.trim()
            }

            try {
                await api.updateStudent(currentStudentID, studentInfo)

                alert('Updated student successfully!')
                editStudentForm.reset()
                editStudentForm.style.display = 'none'
                studentForm.style.display = 'block'

                loadStudents()
            } catch(err) {
                console.error(err)
            }
        })
    }

    // FOR DELETING AND EDITING
    if(studentDivContainer) {
        studentDivContainer.addEventListener('click', async (e) => {
            e.preventDefault()

            const target = e.target
            const studentItem = target.closest('.student-item')
            if(!studentItem) return

            const studentID = studentItem.dataset.id

            // FOR DELETE
            if(target.classList.contains('delete-btn')) {
                if(confirm('Are you sure you want to delete this student?')) {
                    try {
                        await api.deleteStudent(studentID)
                        loadStudents()
                    } catch(err) {
                        console.error(err)
                    }
                }
            }

            // FOR EDIT
            if(target.classList.contains('edit-btn')) {
                try {
                    currentStudentID = studentID
                    const student = await api.fetchStudent(currentStudentID)

                    // render them
                    studentForm.style.display = 'none'
                    editStudentForm.style.display = 'flex'

                    document.querySelector('#edit-full-name').value = student.name
                    document.querySelector('#edit-age').value = student.age
                    
                } catch(err) {
                    console.error(err)
                }
            }
        })
    }

    loadStudents()
})