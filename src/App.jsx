import React, {useState,useRef} from 'react'
import './App.css'

const App = () => {
  const [time, setTime] = useState(0)
  const timerRef = useRef(null)

  const startTimer =()=>{
    if(timerRef.current) return;

    timerRef.current = setInterval(()=>{
      setTime((prevTime)=> prevTime +1)
    },1000)
  }

  const stopTimer =()=>{
    clearInterval(timerRef.current)
    timerRef.current = null
  }

  const resetTimer = ()=>{
    stopTimer();
    setTime(0);
  }

  const formatTime = (time) => {
    const getSeconds = `0${time % 60}`.slice(-2)
    const minutes = Math.floor(time / 60)
    const getMinutes = `0${minutes % 60}`.slice(-2)
    const getHours = `0${Math.floor(time / 3600)}`.slice(-2)

    return `${getHours} : ${getMinutes} : ${getSeconds}`
  }



  return (
    <div className='card'>
      <h2>Zeeshan's StopWatch</h2>
      <h1 className='timer'>{formatTime(time)}</h1>

      <button onClick={startTimer}>Start Time</button>
      <button onClick={stopTimer}>Stop Time</button>
      <button onClick={resetTimer}>Reset Time</button>
    </div>
  )
}

export default App