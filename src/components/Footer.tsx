const footerLinks = {
    Models: [
        { label: 'BYD HAN', href: '/us/car/han-ev' },
        { label: 'YANGWANG U9', href: '/us/car/yangwang-u9' },
    ],
    Company: [
        { label: 'About BYD', href: '/us/about-byd' },
        { label: 'News', href: '/us/news-list' },
        { label: 'Contact', href: '/us/contact-us' },
        { label: 'BYD WORLD', href: 'https://byd-metaverse.mkms.io/' },
    ],
    Legal: [
        { label: 'Privacy & Legal', href: '/us/legal/privacy' },
        { label: 'Cookie Policy', href: '/us/legal/cookie-policy' },
        { label: 'Do Not Sell My Info', href: '/us/legal/california-consumer-privacy-act' },
        { label: 'Data Privacy', href: '/us/data-privacy' },
    ],
}

const socialLinks = [
    { label: 'Facebook', href: 'https://www.facebook.com/bydcompany', icon: 'https://www.byd.com/material/byd-site/public-icon/social-media/facebook.svg' },
    { label: 'Twitter', href: 'https://twitter.com/BYDCompany', icon: 'https://www.byd.com/material/byd-site/public-icon/social-media/twitter.svg' },
    { label: 'Instagram', href: 'https://www.instagram.com/bydusa/', icon: 'https://www.byd.com/material/byd-site/public-icon/social-media/ins.svg' },
]

const Footer = () => {
    return (
        <footer className='bg-black text-white'>
            <div className='px-6 lg:px-16 pt-16 pb-12'>
                <div className='flex flex-col lg:flex-row lg:justify-between gap-12'>

                    {/* Brand */}
                    <div className='lg:w-1/4'>
                        <img
                            src='https://www.byd.com/material/byd-site/america-public/byd-logo.svg'
                            alt='BYD'
                            className='w-20 mb-6 brightness-0 invert'
                        />
                        <p className='text-gray-500 text-xs leading-relaxed mb-8 max-w-55'>
                            Build Your Dreams. Pioneering sustainable mobility with cutting-edge electric vehicles.
                        </p>
                        <div className='flex gap-3'>
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target='_blank'
                                    rel='noreferrer'
                                    aria-label={s.label}
                                    className='w-9 h-9 border border-gray-800 flex items-center justify-center hover:border-gray-500 transition-colors group'
                                >
                                    <img
                                        src={s.icon}
                                        alt={s.label}
                                        className='w-4 h-4 brightness-0 invert opacity-40 group-hover:opacity-100 transition-opacity'
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Nav columns */}
                    <div className='grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-16'>
                        {Object.entries(footerLinks).map(([section, links]) => (
                            <div key={section}>
                                <p className='text-[9px] tracking-[4px] uppercase text-gray-600 mb-5'>{section}</p>
                                <ul className='space-y-3'>
                                    {links.map((link) => (
                                        <li key={link.label}>
                                            <a href={link.href} className='text-gray-400 text-sm hover:text-white transition-colors'>
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom bar */}
                <div className='border-t border-gray-900 px-6 lg:px-16 py-5 flex flex-col sm:flex-row justify-between items-center gap-3'>
                    <p className='text-gray-700 text-[11px] tracking-wider'>
                        © {new Date().getFullYear()} BYD Company Ltd. All rights reserved.
                    </p>
                    <div className='flex gap-6'>
                        <a href='/us/legal/privacy' className='text-gray-700 text-[11px] hover:text-gray-400 transition-colors'>Privacy</a>
                        <a href='/us/legal/cookie-policy' className='text-gray-700 text-[11px] hover:text-gray-400 transition-colors'>Cookies</a>
                        <a href='/us/legal/california-consumer-privacy-act' className='text-gray-700 text-[11px] hover:text-gray-400 transition-colors'>Do Not Sell</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer