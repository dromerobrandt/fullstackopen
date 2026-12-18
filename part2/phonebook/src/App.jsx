import { useState, useEffect } from 'react'
import axios from 'axios'
import Persons from './components/Persons'
import PersonForm from './components/PersonForm'
import Filter from './components/Filter'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newPerson, setNewPerson] = useState({
    name:   '',
    number: '',
  })
  const [filter, setFilter] = useState('')

  useEffect(() => {
    axios
      .get(`http://localhost:3001/persons`)
      .then(response =>
        setPersons(response.data)
      )
  }, [])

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
