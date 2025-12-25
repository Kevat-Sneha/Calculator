
// import React, { useContext } from 'react'
// import { CalcContext } from '../context/CalcContext'

// const getStyleName = (btn) => {
//   const className = {
//     '=': 'equals',
//     'x': 'opt',
//     '-': 'opt',
//     '+': 'opt',
//     '/': 'opt',
//   }
//   return className[btn]
// }

// const Button = ({ value }) => {
//   const { calc, setCalc } = useContext(CalcContext)

//   // Handle decimal point
//   const commaClick = () => {
//     setCalc({
//       ...calc,
//       num: calc.num.toString().includes('.')
//         ? calc.num
//         : calc.num + value,
//     })
//   }

//   // Clear calculator
//   const resetClick = () => {
//     setCalc({
//       sign: '',
//       num: 0,
//       res: 0,
//     })
//   }

//   // Handle number buttons
//   const handleNumberClick = () => {
//     const numberString = value.toString()

//     let numberValue
//     if (numberString === '0' && calc.num === 0) {
//       numberValue = '0'
//     } else {
//       numberValue = Number(calc.num + numberString)
//     }

//     setCalc({
//       ...calc,
//       num: numberValue,
//     })
//   }
  
//   const signClick = () =>{
//     setCalc({
//       sign: value,
//       res: !calc.res && calc.num ? calc.num :calc.res,
//       num: 0
//     })
//   }

//   const equalsClick = () =>{
//     if (calc.res && calc.num){
//     const math = (a, b ,sign) => {
//       const result = {
//         '+': (a,b) => a + b,
//         '-': (a,b) => a - b,
//         'x': (a,b) => a * b,
//         '/': (a,b) => a / b,
//       }
//       return result[sign](a,b);
//     }
//   }
//     setCalc({
//       res: math(calc.res, calc.num, calc.sign),
//       sign: '',
//       num: 0
//     })
//   }
  
//   const handleBtnClick = () => {
//     const actions = {
//       '.': commaClick,
//       'C': resetClick,
//       '/': signClick,
//       'x': signClick,
//       '-': signClick,
//       '+': signClick,
//       '=': equalsClick


//     }

//     if (actions[value]) {
//       actions[value]()
//     } else {
//       handleNumberClick() // ✅ NO recursion
//     }
//   }

//   return (
//     <button
//       onClick={handleBtnClick}
//       className={`${getStyleName(value)} button`}
//     >
//       {value}
//     </button>
//   )
// }

// export default Button

import React, { useContext } from 'react'
import { CalcContext } from '../context/CalcContext'

const getStyleName = (btn) => {
  const className = {
    '=': 'equals',
    'x': 'opt',
    '-': 'opt',
    '+': 'opt',
    '/': 'opt',
  }
  return className[btn]
}

const Button = ({ value }) => {
  const { calc, setCalc } = useContext(CalcContext)

  // Handle decimal point
  const commaClick = () => {
    setCalc({
      ...calc,
      num: calc.num.toString().includes('.')
        ? calc.num
        : calc.num + value,
    })
  }

  // Clear calculator
  const resetClick = () => {
    setCalc({
      sign: '',
      num: 0,
      res: 0,
    })
  }

  // Handle number buttons
  const handleNumberClick = () => {
    const numberString = value.toString()

    let numberValue
    if (numberString === '0' && calc.num === 0) {
      numberValue = '0'
    } else {
      numberValue = Number(calc.num + numberString)
    }

    setCalc({
      ...calc,
      num: numberValue,
    })
  }

  // Handle operator click
  const signClick = () => {
    setCalc({
      sign: value,
      res: calc.res ? calc.res : calc.num,
      num: 0,
    })
  }

  // Math operation helper
  const math = (a, b, sign) => {
    const operations = {
      '+': (a, b) => a + b,
      '-': (a, b) => a - b,
      'x': (a, b) => a * b,
      '/': (a, b) => a / b,
    }
    return operations[sign](a, b)
  }

  // Handle equals
  const equalsClick = () => {
    if (!calc.res || !calc.num) return

    setCalc({
      res: math(calc.res, calc.num, calc.sign),
      sign: '',
      num: 0,
    })
  }

  // Main button handler
  const persenClick =() =>{
    setCalc({
      num:(calc.num / 100),
      res:(calc.res / 100),
      sign:''
    })
  }

  const invertClick = () =>{
    setCalc({
      num: calc.num ? calc.num * -1 :0,
      res: calc.res ? calc.res * -1 :0,
      sign:''
    })
  }


  const handleBtnClick = () => {
    const actions = {
      '.': commaClick,
      'C': resetClick,
      '/': signClick,
      'x': signClick,
      '-': signClick,
      '+': signClick,
      '=': equalsClick,
      '%': persenClick,
      '+-':invertClick
    }

    if (actions[value]) {
      actions[value]()
    } else {
      handleNumberClick()
    }
  }

  return (
    <button
      onClick={handleBtnClick}
      className={`${getStyleName(value)} button`}
    >
      {value}
    </button>
  )
}

export default Button



