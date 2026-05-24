const express = require('express')
const app = express()

app.use(express.json()) 

// Fake in-memory database
let users = []

// 1. REGISTER - POST
app.post('/register', (req, res) => {
    const { name, email, password } = req.body
    const existingUser = users.find(u => u.email === email)
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' })
    }
    const newUser = { id: users.length + 1, name, email, password }
    users.push(newUser)
    res.status(201).json({ message: 'User registered successfully', user: newUser })
})

// 2. LOGIN - POST
app.post('/login', (req, res) => {
    const { email, password } = req.body
    const user = users.find(u => u.email === email && u.password === password)
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' })
    }
    res.json({ message: 'Login successful', user })
})

// 3. SEARCH - GET
app.get('/search', (req, res) => {
    const { name } = req.query
    const results = users.filter(u =>
        u.name.toLowerCase().includes(name.toLowerCase())
    )
    res.json({ results })
})

// 4. UPDATE PROFILE - PUT
app.put('/update-profile/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const { name, email } = req.body
    const userIndex = users.findIndex(u => u.id === id)
    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' })
    }
    users[userIndex] = { ...users[userIndex], name, email }
    res.json({ message: 'Profile updated', user: users[userIndex] })
})


// 5. DELETE USER - DELETE
app.delete('/delete-user/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const userIndex = users.findIndex(u => u.id === id)
    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' })
    }
    users.splice(userIndex, 1)
    res.json({ message: 'User deleted successfully' })
})

app.listen(4000, () => {
    console.log('Server running on port 4000')
})