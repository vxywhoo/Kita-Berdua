import { useEffect, useRef, useState } from 'react'
import { Heart } from 'lucide-react'

const perjalananList = [
    {
        waktu: 'Juli 2024',
        judul: 'Awal Ketemu',
        cerita: 'Petama kali kita saling kenal, tapi belum begitu akrab',
    },
    {
        waktu: 'April 2026',
        judul: 'Mulai Dekat',
        cerita: 'Mulai Sering chattingan setiap hari, telponan, dan banyak hal lainnya',
    },
    {
        waktu: 'Juni 2026',
        judul: 'Sudah Jadian',
        cerita: 'Ini adalah bulan paling spesial bagi kita berdua, karna kita sudah resmi',
    },
    {
        waktu: 'Sekarang',
        judul: 'Terus Bersama',
        cerita: 'Masih terus nulis kenangan baru berdua sampai nanti.',
    },
]

function PerjalananKita({ className = '' }) {
    const sectionRef = useRef(null)
    const lineRef = useRef(null)
    const cardRefs = useRef([])
    const [visiblePoints, setVisiblePoints] = useState({})

    // Smooth reveal per point saat masuk viewport
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const index = entry.target.getAttribute('data-index')
                    if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
                        setVisiblePoints((prev) =>
                            prev[index] ? prev : { ...prev, [index]: true }
                        )
                    }
                })
            },
            {
                threshold: 0.2,
                rootMargin: '0px 0px -8% 0px',
            }
        )

        cardRefs.current.forEach((el) => {
            if (el) observer.observe(el)
        })

        return () => observer.disconnect()
    }, [])

    // Parallax scroll untuk garis putus-putus & gerak halus tiap point
    useEffect(() => {
        let rafId = null

        const updateParallax = () => {
            const section = sectionRef.current
            if (section) {
                const rect = section.getBoundingClientRect()
                const vh = window.innerHeight || 1

                // Progress garis putus-putus (0% -> 100%) mengikuti posisi scroll
                if (lineRef.current) {
                    const rawProgress = (vh * 0.72 - rect.top) / (rect.height * 0.78)
                    const clamped = Math.max(0, Math.min(1, rawProgress))
                    lineRef.current.style.height = `${clamped * 100}%`
                }

                // Parallax offset halus per card berdasarkan jaraknya ke tengah layar
                cardRefs.current.forEach((el, idx) => {
                    if (!el) return
                    const cardRect = el.getBoundingClientRect()
                    const centerOffset = (cardRect.top + cardRect.height / 2 - vh * 0.55) / vh
                    const speed = 14 + idx * 3
                    const y = Math.max(-18, Math.min(18, centerOffset * speed))
                    el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`
                })
            }
            rafId = null
        }

        const handleScroll = () => {
            if (rafId !== null) return
            rafId = requestAnimationFrame(updateParallax)
        }

        updateParallax()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => {
            window.removeEventListener('scroll', handleScroll)
            if (rafId !== null) cancelAnimationFrame(rafId)
        }
    }, [])

    return (
        <div
            ref={sectionRef}
            className={`relative w-full bg-white rounded-t-3xl z-50 pt-7 pb-28 flex flex-col items-center overflow-x-clip ${className}`}
        >
            {/* Header Perjalanan Kita */}
            <div className='flex flex-col items-center mb-8'>
                <h1 className='text-2xl text-[#F58EAE] font-bold tracking-wide'>
                    PERJALANAN KITA
                </h1>
                <span className='text-[11px] text-[#5c4a50]/65 mt-0.5'>
                    Jejak kecil kita
                </span>
            </div>

            {/* Rute Vertikal (Garis di Kanan, Isi di Kiri) */}
            <div className='relative w-80'>
                {/* Garis putus-putus dasar (kanan) */}
                <div className='absolute right-3 top-3 bottom-3 w-0 border-r-2 border-dashed border-[#fde4ec]' />

                {/* Garis putus-putus aktif mengikuti scroll */}
                <div
                    ref={lineRef}
                    className='absolute right-3 top-3 w-0 border-r-2 border-dashed border-[#F58EAE] transition-[height] duration-150 ease-out'
                    style={{ height: '0%' }}
                />

                {/* 4 Point Perjalanan */}
                <div className='flex flex-col gap-7'>
                    {perjalananList.map((item, idx) => {
                        const isVisible = Boolean(visiblePoints[idx])

                        return (
                            <div
                                key={item.judul}
                                data-index={idx}
                                ref={(el) => {
                                    cardRefs.current[idx] = el
                                }}
                                className='relative flex items-center justify-end pr-9 will-change-transform'
                            >
                                {/* Card Isi (Sebelah Kiri Garis) */}
                                <div
                                    className={`w-full bg-white rounded-2xl border border-[#fde4ec] shadow-md p-4 text-right transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                        isVisible
                                            ? 'opacity-100 translate-x-0 scale-100'
                                            : 'opacity-0 -translate-x-5 scale-95'
                                    }`}
                                >
                                    <span className='inline-block bg-[#fde4ec] text-[#F58EAE] text-[10px] font-semibold px-2.5 py-0.5 rounded-full'>
                                        {item.waktu}
                                    </span>
                                    <h2 className='text-[#F58EAE] font-semibold text-sm mt-1.5'>
                                        {item.judul}
                                    </h2>
                                    <p className='text-[11px] text-[#5c4a50]/85 leading-relaxed mt-0.5'>
                                        {item.cerita}
                                    </p>
                                </div>

                                {/* Konektor putus-putus kecil ke titik */}
                                <div
                                    className={`absolute right-4.5 w-4.5 border-t-2 border-dashed border-[#F58EAE]/60 transition-opacity duration-500 ${
                                        isVisible ? 'opacity-100' : 'opacity-0'
                                    }`}
                                />

                                {/* Titik Point (Garis Kanan) */}
                                <div
                                    className={`absolute right-0.75 w-5 h-5 rounded-full bg-white border-2 border-[#F58EAE] shadow-sm flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                        isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                                    }`}
                                >
                                    <Heart size={9} fill='#F58EAE' className='text-[#F58EAE]' />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default PerjalananKita
