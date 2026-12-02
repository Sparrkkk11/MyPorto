

const Navbar = () => {
    return(
        <div className="flex justify-between items-center">
            <div>
                SPARK
            </div>
            <div className="flex gap-5">
                <span>Tentang</span>
                <span>Riwayat</span>
                <span>Keahlian</span>
                <span>Proyek</span>
                <span>Kontak</span>
            </div>
            <div>
                <img 
                    src="/topeng-sparkle.png" alt="Topeng Sparkle"
                    className="h-12 w-12 object-contain"
                />
            </div>
        </div>
    );
}

export default Navbar;