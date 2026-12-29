const express = require('express')
const morgan = require('morgan')
const cors = require('cors')

morgan.token('body', (request) => JSON.stringify(request.body))

const app = express()

let persons = [
  { 
    "id": "1",
    "name": "Arto Hellas", 
    "number": "040-123456"
  },
  { 
    "id": "2",
    "name": "Ada Lovelace", 
    "number": "39-44-5323523"
  },
  { 
    "id": "3",
    "name": "Dan Abramov", 
    "number": "12-43-234345"
  },
  { 
    "id": "4",
    "name": "Mary Poppendieck", 
    "number": "39-23-6423122"
  }
]

app.use(express.json())
app.use(morgan(
  ':method :url :status :res[content-length] - :response-time ms :body'
))
app.use(cors())
app.use(express.static('dist'))

app.get('/api/persons', (request, response) => 
  response.json(persons)
)

app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(person => person.id === id)

  if (person)
    response.json(person)
  else {
    response.statusMessage = `Person with id ${id} not in phonebook`
    response.status(404).end()
  }
})

app.get('/info', (request, response) =>
  response.send(
    `<p>Phonebook has info for ${persons.length} people</p>
    <p>${new Date().toString()}</p>`
  )
)

app.delete('/api/persons/:id', (request, response) => {
  persons = persons.filter(person => person.id !== request.params.id)

  response.status(204).end()
})

const generateId = () => Math.random().toString().substring(2,10)

app.post('/api/persons/', (request, response) => {
  const body = request.body

  for (const field of ['name', 'number'])
    if (!body[field])
      return response.status(400).json({
        error: `${field} is missing`
      })

  if (persons.some(person => person.name === body.name))
    return response.status(409).json({
      error: 'name must be unique'
    })
  
  const person = {
    id: generateId(),
    ...body
  }

  persons = persons.concat(person)

  response.json(person)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`)
})