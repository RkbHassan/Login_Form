import React, { useState } from 'react'
import { ToastContainer, toast, Zoom } from 'react-toastify';
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { LuEyeOff } from "react-icons/lu";

const App = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  const notify = () => toast('Succesfully login',
    {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Zoom,
    });


  const handleEmail = (e) => {
    setEmail(e.target.value);
  }

  const handlePass = (e) => {
    setPass(e.target.value);
  }

  const handleClick = (e) => {
    e.preventDefault();
    if (emailRegex.test(email)) {
      if (passRegex.test(pass)) {
        notify();
      } else {
        alert("Password must be at least 8 characters long and contain at least one letter, one number, one uppercase letter, and one special character");
      }
    } else {
      alert("Invalid Email address");
    }
  }



  return (
    <div>
      <ToastContainer />
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center justify-center py-8 mx-auto md:h-screen lg:py-0">
          <a href="#" className="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
            Login Form
          </a>
          <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                Sign in to your account
              </h1>
              <form className="space-y-4 md:space-y-6" action="#">
                <div>
                  <label
                    htmlFor="email"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="name@company.com"
                    onChange={handleEmail}
                  />
                </div>
                <div>
                  <label
                    htmlFor="password"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password
                  </label>
                  <div className="relative">
                    <input
                      type={show ? 'text' : 'password'}
                      id="password"
                      value={pass}
                      className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 pr-10 shadow-xs placeholder:text-body"
                      placeholder="••••••••"
                      onChange={handlePass}
                    />

                    <button
                      type="button"
                      onClick={() => setShow(prev => !prev)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 dark:text-gray-300"
                      aria-label={show ? 'Hide password' : 'Show password'}
                    >
                      {show ? <LuEyeOff className='h-5 w-5' /> : <MdOutlineRemoveRedEye className='h-5 w-5' />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="remember"
                        aria-describedby="remember"
                        type="checkbox"
                        className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800" />
                    </div>
                    <div className="ml-3 text-sm">
                      <label
                        htmlFor="remember"
                        className="text-gray-500 dark:text-gray-300">Remember me
                      </label>
                    </div>
                  </div>
                  <a href="#"
                    className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-500">Forgot password?
                  </a>
                </div>
                <button
                  type="submit"
                  className="w-full text-white text-2xl bg-green-950 "
                  onClick={handleClick}>Sign in
                </button>
                <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                  Don’t have an account yet?
                  <a href="#"
                    className="font-medium text-primary-600 hover:underline dark:text-primary-500">Sign up
                  </a>
                </p>
              </form>
            </div>
          </div>
        </div>

      </section>

    </div>
  )

}
export default App
