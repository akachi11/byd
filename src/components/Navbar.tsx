import { Globe, Menu, X, ChevronRight } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const globalItems = [
    { label: 'BYD Global', img: 'https://www.byd.com/material/byd-site/us/home/global/BYD-Global.jpg', url: 'https://en.byd.com/' },
    { label: 'Electronics', img: 'https://www.byd.com/material/byd-site/us/home/global/Electronics.jpg', url: 'https://electronics.byd.com/en/home' },
    { label: 'Batteries', img: 'https://www.byd.com/material/byd-site/us/home/global/Batteries.jpg', url: 'https://www.fdbatt.com/en' },
    { label: 'Rail Transit', img: 'https://www.byd.com/material/byd-site/us/home/global/Rail-Transit.jpg', url: 'https://en.byd.com/skyrail/' },
    { label: 'Commercial Vehicles', img: 'https://www.byd.com/material/byd-site/us/home/global/Commercial-Vehicles.jpg', url: 'https://www.bydglobal.com/en/CommercialVehicle.html' },
    { label: 'Forklift', img: 'https://www.byd.com/material/byd-site/us/home/global/Forklift.jpg', url: 'https://en.byd.com/forklift/' },
]

const navLinks = ['Models', 'About BYD', 'News']

const Navbar = () => {
    const [globalOpen, setGlobalOpen] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
    const navigate = useNavigate()

    const openGlobal = () => {
        if (hoverTimer.current) clearTimeout(hoverTimer.current)
        setGlobalOpen(true)
    }

    const closeGlobal = () => {
        hoverTimer.current = setTimeout(() => setGlobalOpen(false), 80)
    }

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [mobileOpen])

    return (
        <div className='relative z-50'>

            {/* ── Top bar ── */}
            <div className='bg-black text-white flex justify-end relative'>
                <div
                    className={`flex gap-1.5 pr-6 lg:pr-16 pl-4 py-1 items-center cursor-pointer transition-colors duration-150 text-sm select-none ${globalOpen ? 'bg-white text-black' : ''}`}
                    onMouseEnter={openGlobal}
                    onMouseLeave={closeGlobal}
                    onClick={() => setGlobalOpen(o => !o)}
                >
                    <Globe size={14} />
                    Global
                </div>

                {/* Global dropdown */}
                {globalOpen && (
                    <div
                        className='absolute top-full left-0 right-0 bg-white z-50 shadow-xl border-t border-gray-100'
                        onMouseEnter={openGlobal}
                        onMouseLeave={closeGlobal}
                    >
                        <div className='grid grid-cols-3 lg:grid-cols-6 gap-4 p-4 lg:p-6'>
                            {globalItems.map((item) => (
                                <div
                                    key={item.label}
                                    className='text-center cursor-pointer group'
                                    onClick={() => { navigate(item.url); setGlobalOpen(false) }}
                                >
                                    <img
                                        src={item.img}
                                        alt={item.label}
                                        className='w-full object-cover mb-2 group-hover:opacity-75 transition-opacity duration-200'
                                    />
                                    <p className='font-semibold text-xs lg:text-sm text-gray-800'>{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* ── Main navbar ── */}
            <div className='bg-gray-800 flex items-center justify-between px-6 lg:px-8 py-3 lg:py-4 relative'>
                <img
                    src='https://www.byd.com/material/byd-site/america-public/byd-logo.svg'
                    alt='BYD'
                    className='w-16 sm:w-20 lg:w-[10%]'
                />

                {/* Desktop center links */}
                <div className='hidden lg:flex absolute left-1/2 -translate-x-1/2 text-white items-center gap-8'>
                    {navLinks.map(link => (
                        <p key={link} className='cursor-pointer hover:opacity-70 transition-opacity text-sm tracking-wide'>
                            {link}
                        </p>
                    ))}
                </div>

                {/* Desktop BYD World */}
                <div className='hidden lg:flex text-white items-center gap-2 shrink-0'>
                    <img src='https://www.byd.com/material/byd-site/data/byd-word.gif' alt='' className='w-10' />
                    <p className='text-sm'>BYD WORLD</p>
                </div>

                {/* Mobile hamburger */}
                <button
                    className='lg:hidden text-white p-1'
                    onClick={() => setMobileOpen(true)}
                    aria-label='Open menu'
                >
                    <Menu size={24} />
                </button>
            </div>

            {/* ── Mobile drawer ── */}
            <div
                className={`fixed inset-0 z-[100] bg-gray-900 flex flex-col lg:hidden transition-transform duration-300 ease-in-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Drawer header */}
                <div className='flex justify-between items-center px-6 py-4 border-b border-gray-700/60'>
                    <img src='https://www.byd.com/material/byd-site/america-public/byd-logo.svg' alt='BYD' className='w-20' />
                    <button onClick={() => setMobileOpen(false)} className='text-white p-1' aria-label='Close menu'>
                        <X size={24} />
                    </button>
                </div>

                {/* Drawer body */}
                <div className='flex-1 overflow-y-auto'>

                    {/* Nav links */}
                    {navLinks.map(link => (
                        <div
                            key={link}
                            className='flex justify-between items-center px-6 py-5 border-b border-gray-700/40 text-white text-base cursor-pointer hover:bg-gray-800 transition-colors'
                            onClick={() => setMobileOpen(false)}
                        >
                            {link}
                            <ChevronRight size={16} className='opacity-30' />
                        </div>
                    ))}

                    {/* BYD World */}
                    <div className='flex justify-between items-center px-6 py-5 border-b border-gray-700/40 text-white text-base cursor-pointer hover:bg-gray-800 transition-colors'>
                        <div className='flex items-center gap-3'>
                            <img src='https://www.byd.com/material/byd-site/data/byd-word.gif' alt='' className='w-7' />
                            BYD WORLD
                        </div>
                        <ChevronRight size={16} className='opacity-30' />
                    </div>

                    {/* Global section */}
                    <div className='px-6 pt-6 pb-3'>
                        <p className='text-gray-400 text-[10px] tracking-[4px] uppercase flex items-center gap-2'>
                            <Globe size={11} /> Global
                        </p>
                    </div>
                    <div className='grid grid-cols-3 gap-3 px-6 pb-10'>
                        {globalItems.map(item => (
                            <div
                                key={item.label}
                                className='text-center cursor-pointer'
                                onClick={() => { navigate(item.url); setMobileOpen(false) }}
                            >
                                <img src={item.img} alt={item.label} className='w-full object-cover mb-1.5 rounded-sm' />
                                <p className='text-white text-[11px] font-medium leading-tight'>{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar