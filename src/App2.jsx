import React, { useRef, useState } from 'react'

function App2() {
    const randomX=gsap.utils.random(-500,500,100)
    const rotatex=gsap.utils.random(-360,360,30)

    const [xValue,setXValue]=useState(0);
    const [roti,setRoti]=useState(0);

    const boxRef=useRef()

    useGSAP(()=>{
        gsap.to(boxRef.current,{
            x:xValue,
            duration:1,
            rotate:roti
        })
    },[xValue,rotatex])

  return (
    <div>
        <button onClick={()=>{
            setXValue(randomX)
            setRoti(rotatex)
        }}>Animate</button>

        <div ref={boxRef} className="box"></div>
      
    </div>
  )
}

export default App2
