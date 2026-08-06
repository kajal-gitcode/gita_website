import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useAudio } from "../context/AudioContext";

function PlayingBars({ active }) {
  return (
    <div className="flex gap-[3px] items-end h-4">
      {[0,1,2].map((i) => (
        <span
          key={i}
          className={`
            w-[4px]
            bg-orange-600
            rounded-full

            ${
              active
                ? "animate-[equalizer_1.4s_ease-in-out_infinite]"
                : "h-[8px]"
            }
          `}
          style={{
            animationDelay: `${i * 0.18}s`,
          }}
        />
      ))}

      <style>
        {`
          @keyframes equalizer {
            0%,100% { height: 4px; }
            50% { height: 14px; }
          }
        `}
      </style>
    </div>
  );
}


export default function AudioQueueOverlay({ onClose }) {
  const {
    playlist,
    currentIndex,
    playQueueIndex,
    clearQueue,
    isPlaying,
  } = useAudio();

  const activeRef = useRef(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({
      block: "center",
    });
  }, []);


  return (
    <div
      className="
        absolute
        right-0
        bottom-full
        mb-3

        w-[260px]
        max-h-[380px]

        bg-white
        backdrop-blur-lg

        border
        border-orange-300

        rounded-none
        shadow-2xl

        overflow-hidden
        z-50
      "
    >

      {/* Header */}
      <div
        className="
          px-4
          py-2

          border-b
          border-orange-200

          flex
          justify-between
          items-center
        "
      >
        <div>
          <h2
            className="
              text-base
              font-serif
              font-bold
              
              text-orange-900
            "
          >
            Queue
          </h2>

          <p className="text-sm text-orange-700/70">
            {playlist.length} verses
          </p>
        </div>


        <div className="flex items-center gap-3">

          <button
            onClick={clearQueue}
            className="
              text-xs
              text-orange-700
              hover:text-orange-900
            "
          >
            Clear
          </button>


          <button
            onClick={onClose}
            className="
              text-orange-800
              hover:text-orange-600
            "
          >
            <X size={24}/>
          </button>

        </div>

      </div>


      {/* List */}
      <div
        className="
          max-h-[300px]
          overflow-y-auto
          p-1
          space-y-0
        "
      >

        {playlist.map((track,index)=>(
          <button
            key={`${track.verseId}-${index}`}
            ref={
              index === currentIndex
                ? activeRef
                : null
            }
            onClick={()=>playQueueIndex(index)}

            className={`
              w-full

              flex
              items-center
              gap-2

              rounded-none

              px-3
              py-1

              text-left

              transition-all

              ${
                index === currentIndex
                ? `
                  bg-orange-100
                  
                  border
                  border-orange-300
                `
                :
                `
                  hover:bg-orange-100/60
                `
              }
            `}
          >

            <div className="w-5 flex justify-center">
              {index === currentIndex && (
                <PlayingBars active={isPlaying} />
              )}
            </div>


            <div>
              <div
                className={`
                  font-serif
                  
                  text-base

                  ${
                    index === currentIndex
                    ? "text-orange-600"
                    : "text-gray-900"
                  }
                `}
              >
                {track.title}
              </div>

              <div
                className="
                  text-xs
                  
                  italic
                  text-gray-500
                  mt-0
                "
              >
                {track.subtitle}
              </div>
            </div>

          </button>
        ))}

      </div>

    </div>
  );
}
