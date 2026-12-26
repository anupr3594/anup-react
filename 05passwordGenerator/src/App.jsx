import { useState , useCallback } from 'react'

function App() {
  const [length , setlength] = useState(8)
   const [numberAllowed, setnumberallowed] = useState(false);

  const [characterallowed , setcharachteraallowed] = useState(false)
  const[password, setpassword] = useState("")

  const passwordGenrator = useCallback(() =>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

      if(numberAllowed) str += "0123456789"
      if(characterallowed) str += "!@#%%$^%**%{}"

       for(let i = 1; i <= length; i++){
        let char = Math.floor(Math.random() * str.length + 1)
        pass = charAt(char)

        setpassword(pass)
         
       }

  }, [length, numberAllowed, characterallowed , setpassword])

  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8  bg-gray-800 text-orange-500'>

     
      <div className= 'flex shadow rounded-lg overflow-hidden mb-4'>
        <input
         type="text" 
          value={password}
          className='outline-none w-full py-1 px-3'
          placeholder='password'
          readOnly

         />
      </div>
    </div>
    </>
  )
}

export default App
