const { db } = require('../database');


// FOR POST
const createStudent = (req, res) => {

    // 1. Fetch the request itself first.
    const { name, age } = req.body;
    // const id = req.user.id

    // 2. Construct the query.
    const query = `
        INSERT INTO students (name, age)
        VALUES (?, ?)
    `;

    // 3. Construct the parameters. The ? in the query also known as the data in the request.
    const params = [name, age];

    // 4. Execute db.run command `db.run(sql, params, callback)`
    //       if CREATING/ADDING/UPDATING/DELETING, ang callback is `function (err)`
    //       if FETCHING, ang callback is `(err, row or rows)`
    db.run(query, params, function(err) {
        if(err) {
            return res.status(500).json({success:false, data:`Server Error: ${err.message}`})
        } else {
            return res.status(200).json({success:true, data: {
                id: this.lastID,
                name: name,
                age: age
            }})
        }
    })
}

// FOR GET
const getAllStudent = (req, res) => {
    const query = 'SELECT * FROM students';
    
    db.all(query, [], (err, rows) => {
        if(err) {
            return res.status(500).json({success:false, data:`Server Error: ${err.message}`})
        } else {
            return res.status(200).json({success:true, data:rows})
        }
    })
}

// FOR GET single
const getStudent = (req, res) => {
    const { id } = req.params
    const query = `
        SELECT * FROM students
        WHERE id = ?
    `;
    const params = [id]

    db.get(query, params, (err, row) => {
        if(err) {
            return res.status(500).json({success:false,data:err.message})
        }

        if(!row) {
            return res.status(404).json({success:false,data:'Student not found.'})
        } else {
            return res.status(200).json({success:true,data:row})
        }
    })
}

// FOR DELETE
const deleteStudent = (req, res) => {
    const { id } = req.params;

    const query = "DELETE FROM students WHERE id = ?"
    const params = [id]

    db.run(query, params, function(err) {
        if(err) {
            return res.status(500).json({success:false, data:`Server Error: ${err.message}`})
        }

        if(this.changes > 0) {
            return res.status(200).json({success:true, data:`Student successfully deleted!: ${this.changes}`})
        } else {
            return res.status(404).json({success:false, data:`Student not found.`})
        }
    })
}

// FOR UPDATE
const updateStudent = (req, res) => {
    const { id } = req.params
    const { name, age } = req.body

    const query = `
        UPDATE students
        SET
            name = COALESCE(?, name),
            age = COALESCE(?, age)
        WHERE id = ?
    `;

    const params = [name, age, id];

    db.run(query, params, function(err) {
        if(err) {
            return res.status(500).json({success:false,data:err.message})
        }

        if(this.changes > 0) {
            return res.status(200).json({success:true,data:`Changes to this student no.${this.lastID}: ${this.changes}`})
        } else {
            return res.status(404).json({success:false,data:"Student not found."})
        }
    })
}

module.exports = { createStudent, getAllStudent, getStudent, deleteStudent, updateStudent }