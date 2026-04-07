import React from 'react'
import { MapPin, Calendar, Clock, Search } from 'lucide-react'

const Hero = () => {
    return (
        <section className='bg-linear-to-br from-blue-500 to-blue-700 text-white sm:py-28 py-16 text-center'>
            <h1 className='text-4xl sm:text-5xl font-bold mb-4'>Find Your Perfect <span className='text-yellow-400'>Rental Car</span></h1>
            <p className='text-lg sm:text-xl mb-12 text-gray-200'>Discover amazing deals n quality vehicles. Book now and drive away with confidence.</p>
            <div className='bg-white rounded-xl shadow-lg p-4 sm:p-6 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-5 gap-4 items-end text-black'>
                <div className=''>
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2'>
                        <MapPin className='h-5 w-5' /><span>Pickup Location</span>
                    </label>
                    <select className='w-full border-gray-300 rounded cursor-pointer'>
                        <option disabled>Select City</option>
                        <option>Karachi</option>
                        <option>Lahore</option>
                        <option>Hyderabad</option>
                    </select>
                </div>
                <div className=''>
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2'>
                        <Calendar className='w-5 h-5'/> <span>Pickup Date</span>
                    </label>
                    <input type="date" className='w-full p-2 border border-gray-300 rounded cursor-pointer' />
                </div>
                <div>
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2'>
                        <Clock className='w-5 h-5'/> <span>Pickup Time</span>
                    </label>
                    <input type="time" className='w-full p-2 border border-gray-300 rounded cursor-pointer' />
                </div>
                <div>
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2'>
                        <Calendar className='w-5 h-5'/> <span>Return Date</span>
                    </label>
                    <input type="date" className='w-full p-2 border border-gray-300 rounded cursor-pointer' />
                </div>
                <div>
                    <button className='flex items-center justify-center gap-2 w-full cursor-pointer bg-blue-500 text-white p-2 rounded hover:bg-blue-700 transition duration-300'>
                        <Search className='w-5 h-5'/> <span>Search Cars</span>
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Hero