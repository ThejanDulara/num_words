import { useState } from 'react'
import './App.css'

function App() {
  const [number, setNumber] = useState('')
  const [copied, setCopied] = useState(false)

  const numberToWords = (num) => {
    if (num === '' || num === undefined || num === null) return ''
    
    const n = parseFloat(num)
    if (isNaN(n)) return 'Invalid number'

    if (n === 0) return 'Zero Rupees Only.'

    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
    const thousands = ['', 'Thousand', 'Million', 'Billion', 'Trillion']

    const convertLessThanThousand = (n) => {
      if (n === 0) return ''
      
      let result = ''
      
      if (n >= 100) {
        result += ones[Math.floor(n / 100)] + ' Hundred '
        n %= 100
      }
      
      if (n >= 10 && n < 20) {
        result += teens[n - 10]
      } else {
        if (n >= 20) {
          result += tens[Math.floor(n / 10)]
          if (n % 10 > 0) result += ' '
        }
        if (n % 10 > 0) {
          result += ones[n % 10]
        }
      }
      
      return result.trim()
    }

    const convertWholeNumber = (n) => {
      if (n === 0) return 'Zero'
      
      let result = ''
      let thousandCounter = 0
      
      while (n > 0) {
        const chunk = n % 1000
        if (chunk !== 0) {
          const chunkWords = convertLessThanThousand(chunk)
          result = chunkWords + (thousands[thousandCounter] ? ' ' + thousands[thousandCounter] : '') + (result ? ' ' + result : '')
        }
        n = Math.floor(n / 1000)
        thousandCounter++
      }
      
      return result.trim()
    }

    const isNegative = n < 0
    const absNum = Math.abs(n)
    const [integerPart, decimalPart] = absNum.toString().split('.')

    let result = ''
    
    if (isNegative) {
      result = 'Minus '
    }

    result += convertWholeNumber(parseInt(integerPart)) + ' Rupees'
    
    if (decimalPart) {
      // Convert decimal part to cents (limit to 2 digits)
      const centsValue = parseInt(decimalPart.padEnd(2, '0').substring(0, 2))
      if (centsValue > 0) {
        result += ' and ' + convertWholeNumber(centsValue) + ' Cents'
      }
    }

    result += ' Only.'

    return result
  }

  const words = numberToWords(number)

  const copyToClipboard = async () => {
    if (!words || words === 'Invalid number') return

    try {
      // Create a temporary div to hold the text with Excel-compatible styling
      const tempDiv = document.createElement('div')
      tempDiv.style.fontFamily = 'Calibri'
      tempDiv.style.fontSize = '11pt'
      tempDiv.textContent = words
      document.body.appendChild(tempDiv)

      // Copy using the Clipboard API with HTML formatting
      const htmlContent = `<span style="font-family: Calibri; font-size: 11pt;">${words}</span>`
      
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([htmlContent], { type: 'text/html' }),
          'text/plain': new Blob([words], { type: 'text/plain' })
        })
      ])

      document.body.removeChild(tempDiv)

      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="container">
      <h1>Number to Words Converter</h1>
      <div className="input-section">
        <label htmlFor="numberInput">Enter a number:</label>
        <input
          id="numberInput"
          type="text"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Type a number..."
          autoFocus
        />
      </div>
      
      {words && (
        <div className="output-section">
          <div className="words-display">
            {words}
          </div>
          <button 
            className="copy-button"
            onClick={copyToClipboard}
            disabled={words === 'Invalid number'}
          >
            {copied ? '✓ Copied!' : 'Copy to Clipboard'}
          </button>
        </div>
      )}
    </div>
  )
}

export default App
