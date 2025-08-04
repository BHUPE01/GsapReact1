import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'

const App = () => {

  /*
  useGSAP(()=>{
    gsap.to(".box",{
      x:1000,
      duration:2,
      delay:1
    })

    */

    const gsapRef=useRef()

    useGSAP(()=>{
      gsap.to(gsapRef.current,{
         x:1000,
      duration:2,
      delay:1
      })
    })

  })
  return (
    <>
    {/* 
  <div>
    <main>
      <div className="box"></div>
      <div ref={gsapRef} className="box"></div>
    </main>
  </div>
*/}

  <div>
      <div className="container">
        <div className="circle"></div>
        <div className="box"></div>
      </div>

      <div className="kuch">
        <div className="circle"></div>
        <div className="box"></div>
      </div>
  </div>
    </>
   
  )
}

export default App
