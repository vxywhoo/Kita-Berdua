import { useRef, useEffect, useState } from 'react'
import { Heart, Music } from 'lucide-react'
import wave from '../assets/svg/wave.svg'
import pakuPayung from '../assets/icons/pakuPayung.svg'
import HalamanAwal from '../assets/HalamanAwal.webp'
import fotoDiRumkot from '../assets/fotoDiRumkot.webp'
import taliTambang from '../assets/svg/taliTambang.svg'
import fotoDiRumkot2 from '../assets/fotoDiRumkot2.webp'
import waveBelakang from '../assets/svg/waveBelakang.svg'
import LaguPlayer from '../components/LaguPlayer'
import PerjalananKita from '../components/PerjalananKita'


function Home() {
    // Variable Use State

    // Variable Use Ref
    const imgRef = useRef(null)
    const kitaBerdua = useRef(null)

    // Memantau Scroll User (useEffect)
    useEffect(() => {
        let animationFrameId;

        const handleScroll = () => {
            animationFrameId = requestAnimationFrame(() => {
                if(imgRef.current) {
                    const offset = window.scrollY * 0.25;
                    imgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.01)`;
                }
            })
        }

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", handleScroll);
            cancelAnimationFrame(animationFrameId);
        };
    }, [])

    // Fungsi Untuk Tombol (Lebih Lengkap?)
    const handleButton = () => {
        kitaBerdua.current?.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <>
            <section className='font-poppins overflow-x-clip relative bg-[#FFF7F8]'>
                <div className='relative w-full overflow-hidden z-0'>
                    {/* Halaman Welcome */}
                    <div>
                        {/* Gambar Halaman Utama */}
                        <img 
                            ref={imgRef}
                            src={HalamanAwal}
                            alt='Ini Foto Waktu Wisuda'
                            className='object-cover w-full h-120 z-0'
                            style={{ transform: 'translate3d(0, 0px, 0) scale(1.01)' }}
                        />
                        
                        {/* Background Overlay */}
                        <div className="absolute inset-0 bg-linear-to-b from-[#141312]/30 via-[#141312]/65 via-60% to-(--background)" />
                    </div>
                    
                    {/* Tulisan Welcome */}
                    <div className=' absolute inset-0 flex flex-col items-center justify-center backdrop-blur-[1px]'>
                        <h1 className=' text-[20px] text-white '>WELCOME TO</h1>
                        <h2 className=' text-[45px] font-bold -my-1 text-white '>KITA BERDUA</h2>
                        <div className='flex flex-col items-center'>
                            <p className=' text-[10px] text-white '>eumm.. gua gatau mau nulis apa di paragraph</p>
                            <p className=' text-[10px] text-white '>ini karna gua gabisa berkata kata lagi</p>
                        </div>

                        {/* Tombol */}
                        <div>
                            <button 
                                className=' bg-[#FFF7F8] text-[#F58EAE] font-semibold mt-3 w-38 h-10 rounded-full
                                active:-translate-y-1 active:scale-109 active:shadow-lg active:shadow-[#F58EAE]/80 active:text-xl active:w-42 active:h-14
                                ease-out transition-all duration-300'
                                onClick={handleButton}
                                >
                                Lebih Lengkap?
                            </button>
                        </div>
                    </div>

                    {/* Wave Lengkung */}
                    <div>
                        <img 
                            src={wave} 
                            className='pointer-events-none absolute -bottom-2 left-0 right-0 z-20 w-full'                       
                        />
                        <img 
                            src={waveBelakang}
                            className='pointer-events-none absolute -bottom-1 left-0 right-0 w-full' 
                        />
                    </div>
                </div>

                {/* Halaman Tentang Kita */}
                <div className='scroll-mt-20 relative w-full h-260 flex flex-col items-center py-8 bg-[#FFF7F8] z-50' ref={kitaBerdua}>
                    {/* Judul Halaman Tentang Kita */}
                    <div className='absolute'>
                        <h1 className=' -translate-y-5 text-3xl text-[#F58EAE] font-bold'>TENTANG KITA</h1>
                    </div>

                    {/* Love Belakang Background */}
                    <div className='absolute inset-0 overflow-hidden pointer-events-none flex flex-col items-center py-8'>
                        <Heart size={150} fill='#ffcedf' className='text-[#ffcedf] blur-xs z-0 opacity-50 translate-x-50 translate-y-50'/>
                        <Heart size={150} fill='#ffcedf' className='text-[#ffcedf] blur-xs z-0 opacity-50 -translate-x-50 translate-y-50'/>
                        <Heart size={150} fill='#ffcedf' className='text-[#ffcedf] blur-xs z-0 opacity-50 -translate-x-50 -translate-y-50'/>
                    </div>

                    {/* Tali Tambang */}
                    <div className='absolute -mt-10'>
                        <img 
                            src={taliTambang} 
                            className='object-cover w-full drop-shadow-[0_6px_5px_rgba(0,0,0,0.3)]'                        
                        />
                    </div>

                    {/* Paku Payung */}
                    <div className='z-50 absolute translate-y-16'>
                        <img src={pakuPayung} className=' object-cover w-5 h-auto -translate-x-18.5 translate-y-2' />
                        <img src={pakuPayung} className=' object-cover w-5 h-auto translate-x-17 -translate-y-0.5' />
                    </div>

                    {/* Photo Card 1 */}
                    <div className='mt-15 flex gap-2 z-20'>
                        <div className='bg-white w-30 h-45 object-cover flex flex-col items-center justify-center shadow-lg -translate-x-5 translate-y-4 rotate-6'>
                            <img src={fotoDiRumkot} className=' object-cover w-26 '/>
                            <a className='text-[8px] mt-2'>06.12.2026</a>
                        </div>
                        <div className='bg-white w-30 h-45 object-cover flex flex-col items-center justify-center shadow-lg translate-x-2 translate-y-5 -rotate-4'>
                            <img src={fotoDiRumkot2} className=' object-cover w-26 '/>
                            <a className='text-[8px] mt-2'>06.12.2026</a>
                        </div>
                    </div>

                    {/* Text Tentang Kita - Notes */}
                    <div className='relative mt-20 w-80 z-20'>
                        {/* Layer kertas belakang */}
                        <div className='absolute inset-0 bg-[#FFE4EB] rounded-2xl rotate-2 translate-x-1.5 translate-y-1.5 shadow-sm' />

                        {/* Kertas Notes Utama */}
                        <div className='relative bg-white rounded-2xl shadow-lg border border-[#fde4ec] pt-7 pb-5 px-5'>
                            {/* Selotip Washi Tape */}
                            <div className='absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#F58EAE]/45 -rotate-2 rounded-sm shadow-sm border-x border-dashed border-white/80' />

                            {/* Header Notes */}
                            <div className='flex items-center justify-between border-b-2 border-dashed border-[#fde4ec] pb-2.5 mb-3'>
                                <div className='bg-[#fde4ec] px-3.5 py-1 rounded-full'>
                                    <h1 className='text-[#F58EAE] font-semibold text-lg'>Awal Bertemu</h1>
                                </div>
                                <div className='flex items-center gap-1 text-[#F58EAE]'>
                                    <span className='text-[10px] font-medium'>06.12.26</span>
                                    <Heart size={14} fill='#F58EAE' />
                                </div>
                            </div>

                            {/* Isi Notes Bergaris */}
                            <div className='border-l-2 border-[#fde4ec] pl-3 min-h-32'>
                                <p className='text-[12px] leading-6.5 text-[#5c4a50]'>
                                    awal kita ketemu itu waktu kita kelas 8 SMP, waktu itu kita belum terlalu kenal, hanya tau sebatas nama 
                                    waktu itu juga dia terlalu sibuk sama organisasi jadi kita jarang komunikasi sama sekali
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Lagu Favorite Kita */}
                    <div className='relative mt-10 mb-16 w-80 z-20'>
                        {/* Layer kartu belakang */}
                        <div className='absolute inset-0 bg-[#FFE4EB] rounded-2xl -rotate-2 -translate-x-1.5 translate-y-1.5 shadow-sm' />

                        <div className='relative bg-white w-full rounded-2xl border border-[#fde4ec] shadow-lg p-5 flex flex-col gap-3'>
                            {/* Header Lagu Favorite */}
                            <div className='flex items-center justify-between border-b-2 border-dashed border-[#fde4ec] pb-2.5'>
                                <div className='bg-[#fde4ec] px-3.5 py-1 rounded-full flex items-center gap-1.5'>
                                    <Music size={15} className='text-[#F58EAE]' />
                                    <h1 className='text-[#F58EAE] font-semibold text-lg'>Lagu Favorite</h1>
                                </div>
                                <span className='text-[10px] font-medium text-[#F58EAE] bg-[#FFF7F8] px-2.5 py-0.5 rounded-full border border-[#fde4ec]'>
                                    our playlist ♥
                                </span>
                            </div>

                            {/* Player: otomatis full lebar & rata tengah */}
                            <div className='flex flex-col gap-2.5'>
                                <LaguPlayer
                                    src='https://github.com/vxywhoo/music/raw/refs/heads/main/Hanya-Untuk-mu-Ten2Five.mp3'
                                    judul='Hanya Untukmu'
                                    penyanyi='Ten2Five'
                                />
                                <LaguPlayer 
                                    src='https://github.com/vxywhoo/music/raw/refs/heads/main/Kita-Lewati-Berdua-Overnight.mp3'
                                    judul='Kita Lewati Berdua'
                                    penyanyi='Overnight'
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Perjalanan Kita */}
                <PerjalananKita className='bg-white w-full min-h-screen'/>
                
                {/* Gallery */}

            </section>
        </>
    )
}

export default Home