import React, { useRef } from "react";

const Card = ({
  name,
  tagLine,
  imgPath,
  showStamp = true,
}: {
  name: string;
  tagLine: string;
  imgPath: string;
  showStamp?: boolean;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const tilt = 20;
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * tilt;
    const rotateY = ((x - centerX) / centerX) * -tilt;

    const xPercent = (x / rect.width) * 100;
    const yPercent = (y / rect.height) * 100;

    card.style.setProperty("--x", `${xPercent}%`);
    card.style.setProperty("--y", `${yPercent}%`);
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
      cardRef.current.style.setProperty("--x", "50%");
      cardRef.current.style.setProperty("--y", "50%");
    }
  };
  return (
    <div
      className=" perspective-distant"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div
        className="shader will-change-[rotateX_rotateY] card rounded-xl shadow-2xl"
        ref={cardRef}
      >
        <div className=" max-w-80 max-h-140 bg-neutral-800 flex flex-col gap-4 p-5 pt-8 items-center border-5 border-white/60 rounded-xl">
          <img
            src={imgPath}
            alt="profile photo"
            className="size-70 rounded-sm object-cover"
          />
          <div className="flex-1 w-full font-mono tracking-wider flex flex-col gap-4 justify-between text-white">
            <p className="text-xl w-full truncate">@{name}</p>
            {!!showStamp && (
              <div className="size-30 stamp self-center opacity-80 "></div>
            )}
            <div className="flex justify-between opacity-60 w-full">
              <p>{new Date().toDateString()}</p>
              <p className="w-20 truncate text-right">{tagLine}</p>
            </div>
          </div>
        </div>
        <div></div>
        <div className="shader__layer specular">
          <div className="shader__layer grain"></div>
          <div className="shader__layer mask2"></div>
          <div className="shader__layer mask1"></div>
        </div>
      </div>
    </div>
  );
};

export default Card;
