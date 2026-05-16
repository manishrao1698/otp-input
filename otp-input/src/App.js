
import './App.css';
import * as React from "react";


const OTP_DIGIT_COUNT=6

function App() {

  const [inputArr, setInputArr] = React.useState( new Array(OTP_DIGIT_COUNT).fill(""))
  const refArr = React.useRef([]);

   React.useEffect(()=>{
    refArr.current[0]?.focus()
   },[])

  const handleOnChange=(value, index)=>{
    //only number allowed
    if(isNaN(value)) return
    const newValue = value.trim()
    const newArr = [...inputArr]
    newArr[index]=newValue.slice(-1)
    setInputArr(newArr)
   value && refArr.current[index+1]?.focus()
  }

  const handleOnKeyDown=(e, index)=>{
    if( !e.target.value && e.key==="Backspace"){
      refArr.current[index-1]?.focus()
    }

    // this will also work
    // if( e.key==="Backspace"){
    //   !e.target.value &&  refArr.current[index-1]?.focus()
    // }

  }

  return (
    <div className="App">
      <h1>Validate OTP</h1>
      {
        inputArr.map((input, index)=>{
         return( 
         <input 
         className="otp-input"
         value={inputArr[index]}
         ref={(input)=>(refArr.current[index]=input)}
         type="text"
         onChange={(e)=>handleOnChange(e.target.value,index)}
         onKeyDown={(e)=>handleOnKeyDown(e, index)}
         />
         
        )})
      }
    </div>
  );
}

export default App;
