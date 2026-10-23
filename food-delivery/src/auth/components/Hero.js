"use client"

import Image from "next/image"
import BG from "../../images/BG.png"

export default function Hero({ heading, subtext }) {
    return (
        <div className="relative">
            <Image src={BG} alt="" priority className="w-full h-auto" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <h1 className="text-4xl font-bold text-white">{heading}</h1>
                <p className="mt-4 text-lg text-white">{subtext}</p>
            </div>
        </div>
    )
}