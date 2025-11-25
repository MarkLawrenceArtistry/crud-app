
export function renderStudents(students, divContainer) {
    divContainer.innerHTML = ``

    const table = document.createElement('table')
    table.className = 'students table'
    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>created_at</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    
    const tbody = table.querySelector('tbody')
    students.forEach(student => {
        const row = document.createElement('tr')
        row.dataset.id = student.id
        row.className = 'student-item'

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.created_at}</td>
            <td>
                <div class='action-btn'>
                    <button class='btn edit-btn'>Edit</button>
                    <button class='btn delete-btn'>Delete</button>
                </div>
            </td>
        `;

        tbody.appendChild(row)
    })

    divContainer.appendChild(table)
}