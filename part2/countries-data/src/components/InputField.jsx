const InputField = ({ text, name, value, onChange }) => 
  <div>
    {text} <input name={name} value={value} onChange={onChange}/>
  </div>

export default InputField