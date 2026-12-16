import InputField from "./InputField"

const Button = ({ type, text }) => <button type={type}>{text}</button>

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
      <Button type='submit' text='add'/>
    </form>
  )
}

export default PersonForm