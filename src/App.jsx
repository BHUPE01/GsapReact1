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

    

    const gsapRef=useRef()

    useGSAP(()=>{
      gsap.to(gsapRef.current,{
         x:1000,
      duration:2,
      delay:1
      })
    })
      */
/*
    if we want to anmate paritclur div
    useGSAP(()=>{
      gsap.from(boxRef,{
        rotate:360,         // without reff 
        delay:1,
        duration:1
      })
    },{scope:".container"})


    useGSAP(()=>{
      gsap.from(boxRef.current,{
        rotate:360,           // with reff
        delay:1,
        duration:1
      })
})
    */
const container=useRef()

useGSAP(()=>{
      gsap.from(boxRef.current,{
        rotate:360,
        delay:1,
        duration:1
      })
    },{scope:".container"})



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
      <div   className="container">  {/* <div  ref={container} className="container"></div>}*/}
        <div className="circle"></div>
        <div ref={boxRef} className="box"></div>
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
