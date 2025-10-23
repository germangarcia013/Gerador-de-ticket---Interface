import Image from "next/image";
import backgroundImg from "@/assets/images/pattern-lines.svg";
import backgroundImgBottom from "@/assets/images/pattern-squiggly-line-bottom-desktop.svg";
import backgroundImgtop from "@/assets/images/pattern-squiggly-line-top.svg";
import background from "@/assets/images/background-desktop.png";
import patterCircle from "@/assets/images/pattern-circle.svg";
import { ReactNode } from "react";
type Props = {
  children: ReactNode;
};

export default function HomeBackground({ children }: Props) {
  return (
    <div className="w-screen h-screen relative">
      <Image
        src={background}
        alt="Descrição da imagem"
        priority
        className="object-cover w-screen h-screen"
      />
      <Image src={backgroundImg} alt="" fill />
      <div className="absolute bottom-80 right-96">
        <Image
          src={patterCircle}
          alt="Descrição da imagem"
          width={200}
          className="object-contain"
        />
      </div>
      <div className="absolute bottom-0 left-0">
        <Image
          src={backgroundImgBottom}
          alt="Descrição da imagem"
          className="object-contain xl:w-[700] w-[500]"
        />
      </div>
      <div className="absolute top-10 right-0 ">
        <Image
          src={backgroundImgtop}
          alt="Descrição da imagem"
          className="object-contain xl:w-[400] w-[300]"
        />
      </div>
      <div className="absolute inset-0 flex items-center justify-center z-20">
        {children}
      </div>
    </div>
  );
}
