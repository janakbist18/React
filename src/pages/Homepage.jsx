import { useDispatch, useSelector } from "react-redux"
import { loginSucess } from "../redux/authSlice"

const Homepage = () => {
  const dispatch = useDispatch()

  const {user, isAuthenticated} = useSelector(state => state.auth)

  console.log(isAuthenticated)

  const handleLogin = () =>{
    dispatch(loginSucess("john Doe"))
  }

  return (
    <div className="p-10">This is Home page
      <div>
        <p>username:{user}</p>
      </div>

      <div>
        <button onClick={handleLogin} className="bg-teal-600 text-white px-4 py-2 rounded-b-md cursor-pointer">Login</button>
      </div>

      <p>
        {isAuthenticated ? "user is loggedin" : "user is not Loggedin"}
      </p>
    </div>
  )
}
export default Homepage