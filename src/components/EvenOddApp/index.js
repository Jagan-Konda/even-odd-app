import './index.css'
import {Component} from 'react'

class EvenOddApp extends Component {
  state = {count: 0, nature: 'Even'}

  onIncrement = () => {
    const increasedBy = Math.ceil(Math.random() * 100)
    const {count} = this.state
    const countAfterIncrease = count + increasedBy
    if (countAfterIncrease % 2 === 0) {
      this.setState(prevState => ({
        count: prevState.count + increasedBy,
        nature: 'Even',
      }))
    } else {
      this.setState(prevState => ({
        count: prevState.count + increasedBy,
        nature: 'Odd',
      }))
    }
  }

  render() {
    const {count, nature} = this.state

    return (
      <div className="bg-container">
        <div className="card">
          <h1 className="heading">Count {count}</h1>
          <p className="description">Count is {nature}</p>
          <button type="button" className="button" onClick={this.onIncrement}>
            Increment
          </button>
          <p className="tag-line">
            *Increase By Random Number Between 0 to 100
          </p>
        </div>
      </div>
    )
  }
}

export default EvenOddApp
