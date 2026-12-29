import { Sprout } from "lucide-react";

const Logo = ({dark=false})=>{
    return(
        <a href="#home" className="flex items-center gap-3" aria-label="Patel's Farmer Market Home">
            <div className={`flex h-12 w-12 items-center justify-center rounded-full ${dark ? "bg-white/15" : "bg-forest"}`}>
                <Sprout size={30} className="text-white" />
            </div>
            <div className={dark ? "text-white" : "text-forest"}>
                <h1 className="font-heading text-2xl font-bold leading-tight">
                    Patel's
                </h1>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                    Farmer Market
                </p>
            </div>
        </a>
    );
};

export default Logo;