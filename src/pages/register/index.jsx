import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import * as rs from "../../services/customer_service";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [handleErrors, SetHandleErrors] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const [status, setStatus] = useState(false);
  const navigateTo = useNavigate();

  var obj = new rs.customerService();

  const onSubmit = (data) => {
    // console.log(data);
    
    setStatus(true);

    // send data via api
    const currentAccountState = async () => {
      return await obj.createCustomer(data);
    };

    currentAccountState().then((response) => {
      // console.log('^-^Response: ', response);
      switch (response.statusCode ? response.statusCode : response.status) {
        case 500:
          setStatus(false);
          SetHandleErrors("Something went wrong! Please try again!");
          break;
        case 200:
          setStatus(false);
          // ActivateVerified(response.data.link).then(res => {
          //     router.push('/pages/login')
          // }).catch(err => console.error(err));
          // Router.push("/")
          navigateTo("/login");
          break;
        case 201:
          setStatus(false);
          SetHandleErrors(
            "Please check your inbox to verify that this is your email address. If you don't see anything, check your junk mail box!"
          );
          break;
        case 401:
          setStatus(false);
          SetHandleErrors("Your account is unauthorized!");
          break;
        case 400:
          setStatus(false);
          SetHandleErrors(
            response.data.message
              ? response.data.message
              : "Something went wrong! Please try again!"
          );
          break;
        default:
          setStatus(false);
          SetHandleErrors("Something went wrong! Please try again!");
      }
    });
  };

  return (
    <div className="background">
      <div className="flex bg-white bg-opacity-10 text-white w-full max-w-sm xl:max-w-lg lg:max-2w-lg md:max-w-md py-6 xl:py-10 lg:py-10 md:py-8 border rounded-xl flex-col justify-center">
        <div className="px-8 xl:px-16 lg:px-16 md:px-12">
          <h2 className="text-3xl xl:text-5xl lg:text-5xl md:text-4xl text-center mb-2">
            Sign up
          </h2>
          <h2 className="text-center text-lg xl:text-xl lg:text-xl font-thin">
            Create your Free Account!
          </h2>
        </div>

        <div className="px-8 xl:px-16 lg:px-16 md:px-12 mt-4 xl:mt-6 lg:mt-6 md:mt-6">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
              <label>Username</label>
              <div className="relative">
                <input
                  type="text"
                  className={"px-2 py-3 w-full rounded-lg"}
                  placeholder="Enter your username"
                  {...register("username", {
                    required: "Username is required",
                  })}
                />
                {errors.username?.type && (
                  <div className="absolute top-full text-sm text-red-500">
                    {errors.username?.message?.toString()}
                  </div>
                )}
              </div>
            </div>
            <div className="mb-4">
              <label>Email</label>
              <div className="relative">
                <input
                  type="text"
                  className={"px-3 py-3 w-full rounded-lg text-black"}
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
                {errors.email?.type && (
                  <div className={`absolute text-sm top-full text-red-500`}>
                    {errors.email.message?.toString()}
                  </div>
                )}
              </div>
            </div>
            <div className="mb-4">
              <label>Password</label>
              <div className="relative">
                <input
                  type="password"
                  className={"px-3 py-3 w-full rounded-lg text-black"}
                  placeholder="Enter your password"
                  {...register("password", {
                    required: "Password is required",
                  })}
                />
                {errors.password && (
                  <div className={`absolute top-full text-sm text-red-500`}>
                    {errors.password.message?.toString()}
                  </div>
                )}
              </div>
            </div>
            <button
              className={`p-3 w-full rounded-lg bg-cyan-700 hover:bg-cyan-300 font-bold`}
              type="submit"
            >
              Signup
            </button>
          </form>
          <p className="mt-6 text-center text-sm xl:text-md lg:text-md md:text-md">
            Already have an account?
            <Link to="/login" className="px-1">
              <strong>Login</strong>{" "}
            </Link>{" "}
            Here
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
