import { useRef, useState } from 'react'
import { Play, Pause, Disc3 } from 'lucide-react'

function LaguPlayer({ src, judul, penyanyi, foto }) {
    // Ref & State (masing-masing player punya sendiri)
    const audioRef = useRef(null)
    const [ isPlaying, setIsPlaying ] = useState(false)
    const [ currentTime, setCurrentTime ] = useState(0)
    const [ duration, setDuration ] = useState(0)

    const handlePlayPause = () => {
        const audio = audioRef.current
        if (!audio) return

        if (isPlaying) {
            audio.pause()
            setIsPlaying(false)
        } else {
            // play() return Promise, kalau ditolak browser / link error, state ga ikut berubah
            audio.play()
                .then(() => setIsPlaying(true))
                .catch((err) => console.error('Gagal memutar audio:', err))
        }
    }

    const handleLoadedMetadata = () => setDuration(audioRef.current.duration)
    const handleTimeUpdate = () => setCurrentTime(audioRef.current.currentTime)

    const handleSeek = (e) => {
        const newTime = Number(e.target.value)
        audioRef.current.currentTime = newTime
        setCurrentTime(newTime)
    }

    const formatTime = (time) => {
        if (!time || isNaN(time)) return '0:00'
        const m = Math.floor(time / 60)
        const s = Math.floor(time % 60).toString().padStart(2, '0')
        return `${m}:${s}`
    }

    const progress = duration ? (currentTime / duration) * 100 : 0

    return (
        <div
            className={`rounded-2xl border p-3 flex items-center gap-3 transition-all duration-300 ${
                isPlaying
                    ? 'bg-[#FFF7F8] border-[#F58EAE]/60 shadow-md shadow-[#F58EAE]/15'
                    : 'bg-[#FFF7F8]/60 border-[#fde4ec] hover:bg-[#FFF7F8] shadow-xs'
            }`}
        >
            <audio
                ref={audioRef}
                src={src}
                preload='metadata'
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onEnded={() => setIsPlaying(false)}
            />

            {/* Piringan Vinyl Berputar */}
            <div className='relative shrink-0 w-11 h-11 rounded-full bg-linear-to-br from-[#5c4a50] to-[#3a2d32] flex items-center justify-center shadow-sm ring-2 ring-[#fde4ec]'>
                <div
                    className={`w-full h-full rounded-full flex items-center justify-center ${
                        isPlaying ? 'animate-spin' : ''
                    }`}
                    style={{ animationDuration: '4s' }}
                >
                    <Disc3 size={34} className='text-white/15' />
                    <div className='absolute w-4 h-4 rounded-full bg-[#F58EAE] border-2 border-white flex items-center justify-center'>
                        <div className='w-1 h-1 rounded-full bg-white' />
                    </div>
                </div>
            </div>

            {/* Judul + Equalizer + Slider + Waktu */}
            <div className='flex-1 min-w-0'>
                <div className='flex items-center justify-between gap-2'>
                    <p className='text-[12px] font-semibold text-[#5c4a50] truncate'>
                        {judul}
                    </p>
                    {isPlaying && (
                        <div className='flex items-end gap-0.5 h-3 shrink-0' aria-hidden='true'>
                            <span className='w-0.5 h-full bg-[#F58EAE] rounded-full origin-bottom animate-eq-1' />
                            <span className='w-0.5 h-full bg-[#F58EAE] rounded-full origin-bottom animate-eq-2' />
                            <span className='w-0.5 h-full bg-[#F58EAE] rounded-full origin-bottom animate-eq-3' />
                        </div>
                    )}
                </div>
                <p className='text-[10px] font-light text-[#5c4a50]/65 truncate mb-1.5'>
                    {penyanyi}
                </p>
                <input
                    type='range'
                    min={0}
                    max={duration || 0}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    aria-label={`Seek ${judul}`}
                    className='lagu-slider w-full h-1.5 rounded-full appearance-none cursor-pointer'
                    style={{
                        background: `linear-gradient(to right, #F58EAE ${progress}%, #fde4ec ${progress}%)`
                    }}
                />
                <div className='flex justify-between text-[9px] tabular-nums text-[#5c4a50]/70 mt-1'>
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>

            {/* Tombol Play/Pause */}
            <button
                onClick={handlePlayPause}
                aria-label={isPlaying ? `Pause ${judul}` : `Play ${judul}`}
                className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer ${
                    isPlaying
                        ? 'bg-[#F58EAE] text-white shadow-md shadow-[#F58EAE]/40'
                        : 'bg-[#fde4ec] text-[#F58EAE] hover:bg-[#F58EAE] hover:text-white'
                }`}
            >
                {isPlaying ? <Pause size={16} /> : <Play size={16} className='ml-0.5' />}
            </button>
        </div>
    )
}

export default LaguPlayer