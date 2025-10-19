"use client";

import OverlayMenu from "@/components/OverlayMenu";
import {useEffect, useRef, useState} from "react";
import Image from "next/image";
import { RxHamburgerMenu } from "react-icons/rx";
import Link from "next/link";


export default function Navbar(){
    const [menuOpen, setMenuOpen] = useState<boolean>(false)
    const [visible, setVisible] = useState<boolean>(true);
    const [forceVisible, setForceVisible] = useState<boolean>(false);

    const lastScrollY = useRef<number>(0);
    const timerId = useRef<ReturnType<typeof setTimeout> | null>(null);


    useEffect(()=>{
        const homeSection = document.querySelector("#home");
        const observer = new IntersectionObserver(([entry])=>{
            if(entry.isIntersecting){
                setForceVisible(true)
                setVisible(true)
            } else{
                setForceVisible(false)

            }
        }, {threshold: 0.1});
        if(homeSection) observer.observe(homeSection);

        return ()=> {
            if(homeSection) observer.unobserve(homeSection);
        }
    }, []);


    useEffect(() => {
        const handleScroll = ()=>{
            if(forceVisible){
                setForceVisible(true);
                return;
            }
        }

        const currentScrollY = window.scrollY;
        if(currentScrollY > lastScrollY.current){

            setVisible(false)
        } else{
            setVisible(true)
        if(timerId.current) clearTimeout(timerId.current);
        timerId.current = setTimeout(()=> {
            setVisible(false)
        }, 3000)

        lastScrollY.current = currentScrollY;
        }

        window.addEventListener("scroll", handleScroll, {passive: true});

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if(timerId.current) clearTimeout(timerId.current);
        }


    }, [forceVisible]);

    return (
        <div>
            <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${visible ? "translate-y-0": "-translate-y-full"}`}>
                <div className="flex items-center space-x-2">
                    <Image src="/Logo.png" alt="logo" width={32} height={32}/>
                    <div className="text-2xl font-bold text-white hidden sm:block"> Ayush Maurya</div>
                </div>

                <div className="block lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
                    <button onClick={()=> setMenuOpen(true)} className="text-white text-3xl focus:outline-none" aria-label="open menu">
                        <RxHamburgerMenu />

                    </button>

                </div>


                <div className="hidden lg:block">
                    <Link href="/" className="bg-gradient-to-r fill-rose-500 to-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-lg hover:opacity-90 transition-opacity duration-300"> Reach Out</Link>
                </div>
            </nav>
            <OverlayMenu isOpen={menuOpen} onClose={()=>setMenuOpen(false)}/>
        </div>
    )
}