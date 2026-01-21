import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import axiosClient from '../axiosClient';
import { useStateContext } from '../contexts/ContextProvider';

export default function Register() {
    const nameRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();
    const passwordConfirmationRef = useRef();
    const [errors, setErrors] = useState(null);

    const {setUser, setToken} = useStateContext()

    const onSubmit = (ev) => {
        ev.preventDefault();
        const payload = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            password_confirmation: passwordConfirmationRef.current.value,
        }

        axiosClient.post('/register', payload)
            .then(({data}) => {
                setUser(data.user)
                setToken(data.token)
            })
            .catch((err) => {
                const response = err.response;
                if(response && response.status == 422) {
                    setErrors(response.data.errors)
                }
            })
    }

  return (
    <div class="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div class="sm:mx-auto sm:w-full sm:max-w-sm">
            <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="Your Company" class="mx-auto h-10 w-auto" />
            <h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Register your new account</h2>
        </div>

        <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm my-auto">
            <form onSubmit={onSubmit} class="space-y-6">
                {errors && <div className='bg-red-400 p-4 space-y-2 rounded-md'>
                    {Object.keys(errors).map(key => (
                        <p key={key}>{errors[key][0]}</p>
                    ))}
                </div>}

                <div>
                    <label for="name" class="block text-sm/6 font-medium text-gray-100">Ім'я</label>
                    <div class="mt-2">
                        <input ref={nameRef} id="name" type="text" name="name" autocomplete="name" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
                    </div>
                    <label for="email" class="block text-sm/6 font-medium text-gray-100 mt-3">Email</label>
                    <div class="mt-2">
                        <input ref={emailRef} id="email" type="email" name="email" autocomplete="email" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
                    </div>
                    <label for="password" class="block text-sm/6 font-medium text-gray-100 mt-3">Пароль</label>
                    <div class="mt-2">
                        <input ref={passwordRef} id="password" type="password" name="password" autocomplete="password" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
                    </div>
                    <label for="password-confirmation" class="block text-sm/6 font-medium text-gray-100 mt-3">Підтвердження пароля</label>
                    <div class="mt-2">
                        <input ref={passwordConfirmationRef} id="password-confirmation" type="password-confirmation" name="password-confirmation" autocomplete="password-confirmation" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
                    </div>
                </div>

                <div>
                    <button type="submit" class="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 cursor-pointer">Зареєструватися</button>
                </div>
            </form>

            <p class="mt-10 text-center text-sm/6 text-gray-400">
            Вже маєш акаунт?
            <Link to="/login" className='font-semibold ml-1 text-indigo-400 hover:text-indigo-300'>
              Увійти
            </Link>
            </p>
        </div>
    </div>
  )
}
