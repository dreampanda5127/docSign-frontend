import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { setAuth } from "../../actions/userActions";

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const onSubmit = ( data ) => {
    console.log(data);
    dispatch(setAuth(data));
    navigate('/')
  }

  return (
    <div className="background">
      <div className="flex bg-white bg-opacity-10 text-white w-full max-w-sm xl:max-w-lg lg:max-2w-lg md:max-w-md py-6 xl:py-10 lg:py-10 md:py-8 border rounded-xl flex-col justify-center">
        <div className="px-8 xl:px-16 lg:px-16 md:px-12">
          <h2 className="text-3xl xl:text-5xl lg:text-5xl md:text-4xl text-center mb-2">
            Login
          </h2>
          <h2 className="text-center text-lg xl:text-xl lg:text-xl font-thin">
            Welcome onboard with us!
          </h2>
        </div>

        <div className="px-8 xl:px-16 lg:px-16 md:px-12 mt-4 xl:mt-6 lg:mt-6 md:mt-6">
          <form className="space-y-6" onSubmit={ handleSubmit(onSubmit) }>
            <div className="mb-6 relative">
              <label>Username</label>
              <div className="relative">
                <input
                  type="text"
                  className={"px-3 py-3 w-full rounded-lg text-black"}
                  placeholder="Enter your username"
                  {
                    ...register('username', {
                      required: 'Username is required',
                    })
                  }
                />
                {
                  errors.username?.type && (
                    <div className={ `mt-2 text-sm text-red-500 absolute top-full` }>{ errors.username.message?.toString() }</div>
                )
                }
              </div>
            </div>
            <div className="mb-6 relative">
              <label>Password</label>
              <div className="relative">
                <input
                  type="password"
                  className={"px-3 py-3 w-full rounded-lg text-black"}
                  placeholder="Enter your password"
                  { ...register('password', 
                    { 
                        required: 'Password is required',  
                    } 
                    )
                  }  
                />
                {
                  errors.password && (
                      <div className={ `mt-2 text-sm text-red-500 absolute top-full` }>{ errors.password.message?.toString() }</div>
                  )
                }
              </div>
              <div className="text-right mt-2">
                <Link to={`/forget-password`}>Forget Password?</Link>
              </div>
            </div>

            <button
              className={`p-3 w-full rounded-lg bg-cyan-700 hover:bg-cyan-300 font-bold`}
              type="submit"
            >
              LOGIN
            </button>
          </form>

          <p className="mt-6 text-center text-sm xl:text-md lg:text-md md:text-md">
            New user?{" "}
            <Link to="/register" className="px-1">
              <strong>Register</strong>{" "}
            </Link>{" "}
            Here
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
