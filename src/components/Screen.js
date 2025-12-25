import { useContext } from 'react'
import { CalcContext } from '../context/CalcContext'
// import { Textfit } from 'react-textfit';

const Screen = () => {
  const { calc } = useContext(CalcContext);
  return (
    <>
    <div className="Screen " max={70} mode="single" style={{fontSize: '30px'}}>{calc.num ? calc.num : calc.res}</div>
    {/* <Textfit className="screen">0322</Textfit> */}
    </>
  )
}

export default Screen