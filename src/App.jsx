import { useState } from 'react'
import './App.css'

const OPERATORS = {
  '÷': (a, b) => a / b,
  '×': (a, b) => a * b,
  '−': (a, b) => a - b,
  '+': (a, b) => a + b,
}

function formatNumber(value) {
  const num = typeof value === 'number' ? value : parseFloat(value)
  if (Number.isNaN(num)) return '0'
  if (!Number.isFinite(num)) return 'Error'
  const str = num.toString()
  if (str.length > 12) {
    return num.toPrecision(10).replace(/\.?0+$/, '').replace(/\.?0+e/, 'e')
  }
  return str
}

export default function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)
  const [expression, setExpression] = useState('')

  const clearAll = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperator(null)
    setWaitingForOperand(false)
    setExpression('')
  }

  const inputDigit = (digit) => {
    if (display === 'Error') {
      setDisplay(String(digit))
      setWaitingForOperand(false)
      return
    }
    if (waitingForOperand) {
      setDisplay(String(digit))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit)
    }
  }

  const inputDot = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
      return
    }
    if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const toggleSign = () => {
    if (display === '0' || display === 'Error') return
    setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display)
  }

  const inputPercent = () => {
    const value = parseFloat(display)
    if (Number.isNaN(value)) return
    setDisplay(formatNumber(value / 100))
  }

  // Terapkan operator yang sedang pending (kalau ada), lalu simpan hasilnya
  // sebagai previousValue baru. Mengembalikan angka hasilnya.
  const resolvePending = (inputValue) => {
    if (operator === null || previousValue === null) {
      return inputValue
    }
    const result = OPERATORS[operator](previousValue, inputValue)
    return Number.isFinite(result) ? result : NaN
  }

  const performOperation = (nextOperator) => {
    const inputValue = parseFloat(display)
    const result = resolvePending(inputValue)
    const formatted = formatNumber(result)

    setDisplay(formatted)
    setPreviousValue(formatted === 'Error' ? null : result)
    setExpression(`${formatted} ${nextOperator}`)
    setOperator(nextOperator)
    setWaitingForOperand(true)
  }

  const calculateResult = () => {
    if (operator === null || previousValue === null) return
    const inputValue = parseFloat(display)
    const result = OPERATORS[operator](previousValue, inputValue)

    setExpression(`${formatNumber(previousValue)} ${operator} ${formatNumber(inputValue)} =`)
    setDisplay(formatNumber(result))
    setPreviousValue(null)
    setOperator(null)
    setWaitingForOperand(true)
  }

  const handleButton = (label) => {
    if (label === 'AC') return clearAll()
    if (label === '±') return toggleSign()
    if (label === '%') return inputPercent()
    if (label === '=') return calculateResult()
    if (label === '.') return inputDot()
    if (['÷', '×', '−', '+'].includes(label)) return performOperation(label)
    return inputDigit(label)
  }

  const buttons = [
    ['AC', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ]

  return (
    <div className="calculator">
      <div className="screen">
        <div className="expression">{expression || '\u00A0'}</div>
        <div className="display">{display}</div>
      </div>
      <div className="keypad">
        {buttons.flat().map((label) => (
          <button
            key={label}
            onClick={() => handleButton(label)}
            className={[
              'key',
              ['÷', '×', '−', '+'].includes(label) ? 'key-operator' : '',
              ['AC', '±', '%'].includes(label) ? 'key-function' : '',
              label === '0' ? 'key-zero' : '',
              label === '=' ? 'key-equals' : '',
            ].join(' ').trim()}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
