import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { registerUser } from "../services/auth.service";
import { useAuth } from "../context/AuthContext";


const Register = () => {

  const navigate = useNavigate();

  const { login } = useAuth();


  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");

  const [showPassword,setShowPassword] = useState(false);

  const [error,setError] = useState("");

  const [loading,setLoading] = useState(false);



  const handleSubmit = async(e)=>{

    e.preventDefault();

    setError("");


    if(password !== confirmPassword){
      setError("Passwords do not match");
      return;
    }


    try{

      setLoading(true);


      const data = await registerUser(
        name,
        email,
        password
      );


      // save auth data
      login(
        data.user,
        data.token
      );


      navigate("/chat");


    }catch(err){

      setError(err.message);

    }finally{

      setLoading(false);

    }

  }



  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">


      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">


        <h1 className="text-3xl font-bold text-white text-center">
          Create Account
        </h1>


        <p className="text-slate-400 text-center mt-2">
          Join DSA Mentor AI
        </p>



        <form
          onSubmit={handleSubmit}
          className="space-y-5 mt-8"
        >


          <input

            type="text"

            placeholder="Full Name"

            className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"

            value={name}

            onChange={(e)=>setName(e.target.value)}

          />



          <input

            type="email"

            placeholder="Email"

            className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"

            value={email}

            onChange={(e)=>setEmail(e.target.value)}

          />



          <div className="relative">

            <input

              type={showPassword ? "text":"password"}

              placeholder="Password"

              className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"

              value={password}

              onChange={(e)=>setPassword(e.target.value)}

            />


            <button

              type="button"

              className="absolute right-4 top-3 text-slate-400"

              onClick={()=>setShowPassword(!showPassword)}

            >

              {
                showPassword
                ?
                <EyeOff size={20}/>
                :
                <Eye size={20}/>
              }

            </button>


          </div>




          <input

            type="password"

            placeholder="Confirm Password"

            className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700 outline-none focus:border-blue-500"

            value={confirmPassword}

            onChange={(e)=>setConfirmPassword(e.target.value)}

          />



          {
            error && (

              <p className="text-red-500 text-sm">
                {error}
              </p>

            )
          }




          <button

            disabled={loading}

            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"

          >

            {
              loading
              ?
              "Creating Account..."
              :
              "Register"
            }

          </button>



        </form>



        <p className="text-center text-slate-400 mt-6">

          Already have an account?

          <Link
            to="/login"
            className="text-blue-500 ml-2"
          >
            Login
          </Link>

        </p>


      </div>


    </div>

  )

}


export default Register;