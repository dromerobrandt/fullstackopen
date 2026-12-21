import InputField from './InputField'

const PersonForm = ({
  newPerson,
  handleChange,
  addPerson
}) => {
  return (
    <form onSubmit={addPerson}>
      <InputField
        text='name'
        name='name'
        value={newPerson.name}
        onChange={handleChange}
      />
      <InputField
        text='number'
        name='number'
        value={newPerson.number}
        onChange={handleChange}
      />
      <button type='submit'>add</button>
    </form>
  )
}

export default PersonForm