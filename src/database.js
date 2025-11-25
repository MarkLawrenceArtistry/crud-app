const sqlite3 = require('sqlite3')
const DB_SOURCE = 'crud.db'

const db = new sqlite3.Database(DB_SOURCE, (err) => {
    if(err) {
        console.log(err.message)
    }
})

const initDB = () => {
    db.serialize(() => {
        db.run('PRAGMA foreign_keys = ON;', (err) => {
            if(err) {
                console.log(err.message)
            }
        })

        const students = `
            CREATE TABLE students (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                age INT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        `

        db.run(students, (err) => {
            if(err) {
                console.log(`ERROR CREATING TABLE ${err.message}`)
            } else {
                console.log(`TABLE CREATED SUCCESSFULLY/ALREADY CREATED.`)
            }
        })
    })
}

module.exports = { db, initDB }