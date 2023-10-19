// import dotenv from 'dotenv';
// // Load environment variables from .env file
// dotenv.config();

export const API_URL = import.meta.env.VITE_API_URL;

export const CONSUMER_URL = import.meta.env.VITE_CONSUMER_URL;

export const TEMPLOC = import.meta.env.VITE_TEMPLOC;

export const classNames = {
    input: 'px-4 py-2 rounded-lg',
    checkbox: 'form-checkbox h-5 w-5 text-indigo-600 transition duration-150 ease-in-out',
    radio: 'form-radio h-5 w-5 text-indigo-600 transition duration-150 ease-in-out',
    infoPanel: 'p-4 rounded-md bg-transparent border-l-cyan-500 border-l-4 shadow-md',
    contentTitle: 'text-xl mb-2',
    panel: '',
}

export const titles = [
    { value: '', option: 'Select title' },
    { value: 'mr', option: 'Mr' },
    { value: 'mrs', option: 'Mrs' },
    { value: 'miss', option: 'Miss' },
    { value: 'dr', option: 'Dr' },
    { value: 'other', option: 'Other' },
]

export const genders = [
    { value: '', option: 'Select Gender' },
    { value: 'Male', option: 'male' },
    { value: 'Female', option: 'female' },
    
]
