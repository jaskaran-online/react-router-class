import { useState } from "react"
import { useNavigate } from "react-router"


export default function Login() {
    const [userName, setUserName] = useState('')
    const navigate = useNavigate()
  return (
    <div>
      <h1 className="text-3xl font-bold py-2 text-center">
        Login
      </h1>
      <div className="flex flex-col gap-4 w-1/2 mx-auto" >
        <form className="flex flex-col gap-4 border-2 border-gray-200 rounded-lg p-4">
            <label>Username</label>
            <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} className="border-2 border-gray-200 rounded-lg p-2" placeholder="Username" />
            <button onClick={() => {
                navigate('/dashboard')
            }} className="bg-blue-500 text-white p-2 rounded-lg">Login</button>
        </form>
      </div>
    </div>
  )
}