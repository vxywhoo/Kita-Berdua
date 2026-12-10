import { Heart } from "lucide-react"

function Navbar() {
    return (
        <>
            <nav className="font-poppins bg-[#fff7f8]/80 w-full h-16">
                {/* Logo Anjay Mabar */}
                <div className="flex items-center h-full gap-2 backdrop-blur-lg shadow-md border-b-[0.1px] border-[#ffffff78] px-4">
                    <Heart color="#F58EAE" strokeWidth={3}/>
                    <h1 className="text-2xl font-semibold text-[#F58EAE] ">KitaBerdua</h1>
                </div>
            </nav>
        </>
    )
}

export default Navbar