import { useState } from 'react'
import Persons from './components/Persons'
import PersonForm from './components/PersonForm'
import Filter from './components/Filter'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas',      number: '040-123456',    id: 1 },
    { name: 'Ada Lovelace',     number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov',      number: '12-43-234345',  id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
  const [newPerson, setNewPerson] = useState({
    name:   '',
    number: '',
  })
  const [filter, setFilter] = useState('')

  const addPerson = (event) => {
    event.preventDefault()

    if (persons.some(person => person.name === newPerson.name)) {
      alert(`${newPerson.name} is already added to phonebook`)
      return
    }
    
    setPersons(persons.concat({...newPerson, id: persons.length + 1}))
    setNewPerson({ name: '', number: ''})
  }

  const handleChange = (event) => 
    setNewPerson({...newPerson, [event.target.name]: event.target.value})

  const changeFilter = (event) => setFilter(event.target.value)

  const filteredPersons = persons.filter((person =>
    person.name.toLowerCase().includes(filter.toLowerCase())))

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter filter={filter} changeFilter={changeFilter} />
      <h2>add a new</h2>
      <PersonForm 
        newPerson={newPerson}
        handleChange={handleChange}
        addPerson={addPerson}
      />
      <h2>Numbers</h2>
      <Persons persons={filteredPersons} />
    </div>
  )
}

export default App
