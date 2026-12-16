import InputField from './InputField'

const Filter = ({ filter, changeFilter }) =>
  <InputField 
    text='filter shown with'
    name='filter'
    value={filter}
    onChange={changeFilter}
  />

export default Filter