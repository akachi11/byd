import React, { useState } from 'react'

const topics = ['Test Drive', 'Purchase Inquiry', 'Service & Support', 'Fleet & Business', 'Other']

const ContactSection = () => {
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        topic: '',
        message: '',
        privacy: false,
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // handle submit
    }

    const inputClass = 'w-full bg-transparent border-b border-gray-700 text-white text-sm py-2.5 focus:outline-none focus:border-white transition-colors placeholder-gray-700'

    return (
        <section className='bg-[#0d0d0d] flex flex-col lg:flex-row min-h-[700px]'>

            {/* Left: image */}
            <div className='relative lg:w-1/2 h-64 lg:h-auto overflow-hidden'>
                <img
                    src='https://www.byd.com/material/byd-site/america-public/new-homepage/contact-us/contact-byd.jpg'
                    alt='Contact BYD'
                    className='w-full h-full object-cover'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10 lg:bg-gradient-to-r lg:from-black/60 lg:to-transparent' />
                <div className='absolute bottom-8 left-8 lg:bottom-16 lg:left-12'>
                    <p className='text-[10px] tracking-[5px] text-white/50 uppercase mb-3'>Get in Touch</p>
                    <h2 className='text-white text-3xl lg:text-5xl font-light tracking-wide leading-tight'>
                        Experience<br />the Future
                    </h2>
                </div>
            </div>

            {/* Right: form */}
            <div className='lg:w-1/2 flex items-center px-6 py-12 lg:px-16 lg:py-20'>
                <form onSubmit={handleSubmit} className='w-full max-w-lg mx-auto lg:mx-0'>
                    <p className='text-[10px] tracking-[5px] text-gray-500 uppercase mb-8'>Contact Us</p>

                    <div className='grid grid-cols-2 gap-4 mb-6'>
                        <div>
                            <label className='text-gray-500 text-[10px] tracking-[3px] uppercase block mb-2'>First Name</label>
                            <input name='firstName' value={form.firstName} onChange={handleChange} className={inputClass} placeholder='John' />
                        </div>
                        <div>
                            <label className='text-gray-500 text-[10px] tracking-[3px] uppercase block mb-2'>Last Name</label>
                            <input name='lastName' value={form.lastName} onChange={handleChange} className={inputClass} placeholder='Doe' />
                        </div>
                    </div>

                    <div className='grid grid-cols-2 gap-4 mb-6'>
                        <div>
                            <label className='text-gray-500 text-[10px] tracking-[3px] uppercase block mb-2'>Email</label>
                            <input name='email' type='email' value={form.email} onChange={handleChange} className={inputClass} placeholder='john@email.com' />
                        </div>
                        <div>
                            <label className='text-gray-500 text-[10px] tracking-[3px] uppercase block mb-2'>Phone</label>
                            <input name='phone' value={form.phone} onChange={handleChange} className={inputClass} placeholder='+1 000 000 0000' />
                        </div>
                    </div>

                    <div className='mb-6'>
                        <label className='text-gray-500 text-[10px] tracking-[3px] uppercase block mb-2'>Topic</label>
                        <select
                            name='topic'
                            value={form.topic}
                            onChange={handleChange}
                            className={`${inputClass} appearance-none cursor-pointer`}
                            style={{ background: 'transparent' }}
                        >
                            <option value='' className='bg-gray-900'>Select a topic</option>
                            {topics.map(t => <option key={t} value={t} className='bg-gray-900'>{t}</option>)}
                        </select>
                    </div>

                    <div className='mb-8'>
                        <label className='text-gray-500 text-[10px] tracking-[3px] uppercase block mb-2'>Message</label>
                        <textarea
                            name='message'
                            value={form.message}
                            onChange={handleChange}
                            rows={3}
                            className={`${inputClass} resize-none`}
                            placeholder='Tell us how we can help...'
                        />
                    </div>

                    <div className='flex items-start gap-3 mb-8'>
                        <input
                            type='checkbox'
                            id='privacy'
                            checked={form.privacy}
                            onChange={(e) => setForm(prev => ({ ...prev, privacy: e.target.checked }))}
                            className='mt-0.5 accent-white'
                        />
                        <label htmlFor='privacy' className='text-gray-500 text-xs leading-relaxed'>
                            I have read and agree to the{' '}
                            <a href='/us/legal/privacy' className='text-white underline hover:text-gray-300 transition-colors'>
                                Privacy Policy
                            </a>
                        </label>
                    </div>

                    <button
                        type='submit'
                        className='w-full border border-white/30 text-white text-[11px] tracking-[4px] uppercase py-4 hover:bg-white hover:text-black transition-all duration-200'
                    >
                        Submit →
                    </button>
                </form>
            </div>
        </section>
    )
}

export default ContactSection