import React, { useState } from 'react'

const models = [
    {
        name: 'BYD HAN',
        type: 'Electric Sedan',
        range: '400',
        power: '469',
        accel: '3.9',
        tag: 'Flagship',
        image: 'https://www.byd.com/material/byd-site/america-public/new-homepage/kv-banner/%E7%BD%91%E9%A1%B5banner%E6%94%B9%E7%89%8820250625pc.jpg',
        href: '/us/car/han-ev',
    },
    {
        name: 'YANGWANG U9',
        type: 'Electric Hypercar',
        range: '280',
        power: '1,287',
        accel: '2.36',
        tag: 'Performance',
        image: 'https://www.byd.com/material/byd-site/mx/-new-homepage/main-banners/u9-homepage-banner-pc.jpg',
        href: '/us/car/yangwang-u9',
    },
]

const ModelsSection = () => {
    const [hovered, setHovered] = useState<number | null>(null)

    return (
        <section className='bg-[#0a0a0a] py-20 px-6 lg:px-16'>
            <div className='mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between'>
                <div>
                    <p className='text-[10px] tracking-[6px] text-gray-500 uppercase mb-3 font-light'>Our Lineup</p>
                    <h2 className='text-white text-4xl lg:text-5xl font-light tracking-wider'>Electric Vehicles</h2>
                </div>
                <a
                    href='/us'
                    className='mt-6 lg:mt-0 text-gray-400 text-sm tracking-[3px] uppercase hover:text-white transition-colors border-b border-gray-600 hover:border-white pb-1'
                >
                    View All Models →
                </a>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {models.map((model, i) => (
                    <a
                        key={i}
                        href={model.href}
                        className='relative overflow-hidden group block'
                        style={{ aspectRatio: '16/10' }}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(null)}
                    >
                        <img
                            src={model.image}
                            alt={model.name}
                            className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                        />
                        <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent' />

                        <div className='absolute top-5 left-5'>
                            <span className='text-[9px] tracking-[4px] uppercase text-white/60 border border-white/20 px-3 py-1'>
                                {model.tag}
                            </span>
                        </div>

                        <div className='absolute bottom-0 left-0 right-0 p-6 lg:p-8'>
                            <p className='text-white/50 text-[10px] tracking-[4px] uppercase mb-2'>{model.type}</p>
                            <h3 className='text-white text-2xl lg:text-3xl font-light tracking-widest mb-4'>{model.name}</h3>

                            <div
                                className='flex gap-6 mb-5 transition-all duration-300'
                                style={{
                                    opacity: hovered === i ? 1 : 0,
                                    transform: hovered === i ? 'translateY(0)' : 'translateY(8px)',
                                }}
                            >
                                {[
                                    { label: 'Range', value: `${model.range} mi` },
                                    { label: 'Power', value: `${model.power} hp` },
                                    { label: '0–60', value: `${model.accel}s` },
                                ].map((spec) => (
                                    <div key={spec.label}>
                                        <p className='text-white/40 text-[9px] tracking-[3px] uppercase'>{spec.label}</p>
                                        <p className='text-white text-sm font-light mt-0.5'>{spec.value}</p>
                                    </div>
                                ))}
                            </div>

                            <div className='flex items-center gap-2 text-white/60 text-[10px] tracking-[4px] uppercase group-hover:text-white transition-colors duration-300'>
                                Explore
                                <span className='transition-transform duration-300 group-hover:translate-x-1'>→</span>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    )
}

export default ModelsSection