import { useState } from 'react'

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const StatisticLine = ({ text, value }) => {
  return (
    <tbody>
      <tr>
        <td>{text}</td>
        <td>{value}</td>
      </tr>
    </tbody>
  )
}

const Statistics = ({ good, neutral, bad, total }) => {
  return (
    <table>
      <StatisticLine text='good'     value={good} />
      <StatisticLine text='neutral'  value={neutral} />
      <StatisticLine text='bad'      value={bad} />
      <StatisticLine text='all'      value={total} />
      <StatisticLine text='average'  value={(good - bad) / total} />
      <StatisticLine text='positive' value={`${(good / total) * 100}%`} />
    </table>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const total = good + neutral + bad

  return (
    <div>
      <h2>give feedback</h2>
      <Button onClick={() => setGood(good + 1)}       text='good' />
      <Button onClick={() => setNeutral(neutral + 1)} text='neutral' />
      <Button onClick={() => setBad(bad + 1)}         text='bad' />
      <h2>statistics</h2>
      {total > 0 ? (
        <Statistics good={good} neutral={neutral} bad={bad} total={total} />
      ) : (
        <p>No feedback given</p>
      )}
    </div>
  )
}

export default App
