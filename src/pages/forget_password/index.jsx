import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const ForgetPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const onSubmit = (data) => {
    console.log(data);
    navigate("/");
  };

  return (
    <div className="background">
      <div className="flex bg-white bg-opacity-10 text-white w-full max-w-sm xl:max-w-lg lg:max-2w-lg md:max-w-md py-6 xl:py-10 lg:py-10 md:py-8 border rounded-xl flex-col justify-center">
        <div className="px-8 xl:px-16 lg:px-16 md:px-12">
          <h2 className="text-3xl xl:text-5xl lg:text-5xl md:text-4xl text-center mb-2">
            Forget Password
          </h2>
          <h2 className="text-center text-lg xl:text-xl lg:text-xl font-thin">
            Did you forget password?
          </h2>
        </div>

        <div className="px-8 xl:px-16 lg:px-16 md:px-12 mt-4 xl:mt-6 lg:mt-6 md:mt-6">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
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
            <button
              className={`p-3 w-full rounded-lg bg-cyan-700 hover:bg-cyan-300 font-bold`}
              type="submit"
            >
              NEXT
            </button>
          </form>

          <p className="mt-6 text-center text-sm xl:text-md lg:text-md md:text-md">
            You have your account ?{" "}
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

export default ForgetPassword;
