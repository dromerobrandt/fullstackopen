import { useState, useEffect } from 'react'
import Persons from './components/Persons'
import PersonForm from './components/PersonForm'
import Filter from './components/Filter'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newPerson, setNewPerson] = useState({
    name:   '',
    number: '',
  })
  const [filter, setFilter] = useState('')

  useEffect(() => {
    personService
      .getAll()
      .then(initialPersons =>
        setPersons(initialPersons)
      )
  }, [])

  const resetField = () => setNewPerson({ name: '', number: ''})

  const addPerson = (event) => {
    event.preventDefault()

    if (persons.some(person => person.name === newPerson.name)) {
      const id = persons.find(p => p.name === newPerson.name).id
      if (window.confirm(
        `${newPerson.name} is already added to phonebooks, replace the old number with a new one?`
      )) {
        personService
          .update(id, newPerson)
          .then(returnedPerson =>
            setPersons(persons.map(person => person.id !== id ? person : returnedPerson))
          )
        resetField()
      }
      return
    }
    
    personService
      .create(newPerson)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        resetField()
      })
  }

  const removePerson = person => {
    if (window.confirm(`Delete ${person.name}?`))
      personService
        .remove(person.id)
        .then(() =>
          setPersons(persons.filter(p => p.id !== person.id))
        )
  }

  const handleChange = (event) => 
    setNewPerson({...newPerson, [event.target.name]: event.target.value})

  const changeFilter = (event) => setFilter(event.target.value)

  const filteredPersons = persons.filter(person =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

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
      <Persons persons={filteredPersons} removePerson={removePerson} />
    </div>
  )
}

export default App
