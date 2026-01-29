import { Link, useNavigate } from "react-router-dom";
import BaseButton from "../BaseButton";
import { Instagram } from 'lucide-react';
import { Phone } from 'lucide-react';
import { MapPin } from 'lucide-react';
import { Send } from 'lucide-react';

export default function Footer() {
    const navigate = useNavigate()
    
    return (
        <header className="px-8 py-4 flex items-center shadow-md gap-4  transition bg-[#EBF4DD] rounded-xl mb-4 mt-2 flex justify-center items-center">
            
            <Link className="hover:text-lg transition-all duration-300 ml-2">
                <MapPin/>
                </Link>
            <Link className="hover:text-lg transition-all duration-300 ml-2">
                <Phone/>
            </Link>
            <Link className="hover:text-lg transition-all duration-300 ml-2">
                <Send/>
            </Link>
              <Link className="hover:text-lg transition-all duration-300 ml-2">
                <Instagram/>
            </Link>
            
        </header>
    )
}