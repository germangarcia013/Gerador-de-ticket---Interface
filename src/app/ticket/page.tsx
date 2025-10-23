"use client";
import Image from "next/image";
import HomeBackground from "../components/home";
import cardTicket from "@/assets/images/pattern-ticket.svg";
import logo from "@/assets/images/logo-full.svg";
import iconGithub from "@/assets/images/icon-github.svg";
import { useGlobalContext } from "../context/GlobalContext";

export default function Home() {
  const { data } = useGlobalContext();
  return (
    <HomeBackground>
      <div className="flex flex-col w-[1440px] h-screen gap-10 ">
        <div className="text-blue-50 justify-evenly h-1/3 flex-col flex items-center w-full pt-14">
          <Image src={logo} alt="" />
          <h1 className="text-4xl text-center font-inconsolata font-bold">
            Congrats,
            <span className="mx-2 text-transparent bg-clip-text bg-gradient-to-r from-[hsl(7,86%,67%)] to-[hsl(0,0%,100%)] text-4xl font-bold">
              {data?.name}
            </span>
            <br /> Your ticket is ready.
          </h1>
          <p className="text-center w-full text-gray-300">
            We've emailed your ticket to <br />
            <span className="text-orange-500">{data?.email}</span> and will send
            updates in <br /> the run up to the event
          </p>
        </div>
        <div className="w-full flex items-center justify-center  ">
          <div className="relative text-blue-50 bv">
            <Image src={cardTicket} alt="CardTicket" className="object-cover" />
            <div className="absolute top-7 left-7 flex flex-col justify-between  h-[200px] ">
              <div className="w-[400px] ">
                <Image src={logo} alt="logo" />
                {data?.fileUpload && (
                  <span className="text-gray-300 font-inconsolata text-sm w-[200px] ">
                    {new Date(data.fileUpload.lastModified).toString()}
                  </span>
                )}
              </div>
              <div className="flex gap-3 ">
                {data?.fileUpload && (
                  <Image
                    src={URL.createObjectURL(data.fileUpload)}
                    alt="teste"
                    width={80}
                    height={60}
                    className="rounded-lg"
                  />
                )}

                <div className="flex flex-col justify-center gap-1 font-inconsolata text-gray-300">
                  <h1 className="text-xl">{data?.name}</h1>
                  <div className="flex gap-1 text-sm items-center">
                    <Image src={iconGithub} alt="" />
                    <h2>{data?.userGithub}</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HomeBackground>
  );
}
