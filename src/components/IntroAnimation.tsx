"use client"

import {useEffect, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";

interface IntroAnimationProps {
    onFinish: () => void;
}

export default function IntroAnimation({onFinish}: IntroAnimationProps) {

    const greetings = [
        "Hello",                     // English
        "नमस्ते (Namaste)",          // Hindi
        "こんにちは (Konnichiwa)",    // Japanese
        "Bonjour",                   // French
        "ਸਤ ਸ੍ਰੀ ਅਕਾਲ (Sat Sri Akaal)", // Punjabi
        "नमस्कार (Namaskar)"         // Marathi
    ];

    const [index, setIndex] = useState<number>(0);
    const [visible, setVisible] = useState<boolean>(true);


    useEffect(() => {
        if(index < greetings.length-1){
            const id = setInterval(()=> setIndex(i=>i+1), 180);
            return ()=> clearInterval(id);
        } else {
            const timeout = setTimeout(()=> setVisible(false), 3000);
            return () => clearInterval(timeout)
        }
    }, [index, greetings.length]);

    return (
       <AnimatePresence onExitComplete={onFinish}>

           {visible && (
               <motion.div
                   className="fixed inset-0 z-[999] flex items-center justify-center bg-black text-white overflow-hidden"
                   initial={{ y: 0 }}
                   exit={{
                       y: "-100%",
                       transition: {
                           duration: 1.05,
                           ease: [0.22, 1, 0.36, 1],
                       },
                   }}
               >
                    <motion.h1 key={index} className="text-5xl md:text-7xl lg:text-8xl font-bold"
                    initial={{opacity: 0, y:20}}
                    animate={{opacity: 1, y:0}}
                    exit={{opacity: 0, y:-20}}
                    transition={{duration: 0.12}}

                    >
                        {greetings[index]}
                    </motion.h1>
               </motion.div>
           )}

       </AnimatePresence>
    )
}