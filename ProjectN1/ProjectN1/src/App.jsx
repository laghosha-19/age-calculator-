import { useState } from 'react'

function App() {

  return (
    <>
      <form className='flex gap-[30px] justify-center align-middle opacity-60 text-[22px] pt-3'>
        <div>
          <p>DAY</p>
          <input required id='inp' className='border-2 h-[50px] rounded-[10px] font-Poppins' type="text" />
        </div>
        <div>
          <p>MONTH</p>
          <input required id='inp2' className='border-2 h-[50px] rounded-[10px] font-Poppins' type="text" />
        </div>
        <div>
          <p>YEAR</p>
          <input required id='inp3' className='border-2 h-[50px] rounded-[10px] font-Poppins' type="text" />
        </div>
        <hr />
        <button className='w-[60px] h-[40px] bg-purple-700 text-white rounded-xl flex justify-center align-middle cursor-pointer p-2 text-[18px] m-8.5' type='submit' onSubmit={submit}>Submit</button>

      </form>
      {/* <img className='flex justify-items-end  w-[60px] bg-purple-700 rounded-[50%]' src="../icon-arrow.svg" alt="logo" /> */}




      <div className='flex items-center flex-col text-[66px] font-Poppins text-black'>
        <p><span id='span1' className='text-purple-500'>--</span> <b>years</b></p>
        <p><span id='span2'  className='text-purple-500'>--</span> <b>months</b></p>
        <p><span id='span3'  className='text-purple-500'>--</span> <b>days</b></p>
      </div>

    </>


  )
  
  function submit(event) {
    const inputN1 = document.getElementById("inp").value
    const inputN2 = document.getElementById("inp2").value
    const inputN3 = document.getElementById("inp3").value
    if (inputN1 >= 31) {
      console.log("Days must be less than 31!")
    }
    
    
    if (inputN2 >= 13) {
      console.log("Months must be less than 12!")
    }
    
    if (inputN3 >= 2026) {
      console.log("Years must be less than a 2025!")
    }
    event.preventDefault()
  }

}

export default App
