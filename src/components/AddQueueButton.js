import { ListPlus } from "lucide-react";
import { useAudio } from "../context/AudioContext";

export default function AddQueueButton({ track }) {
  const { addToQueue } = useAudio();

  return (
    <button
      onClick={() => addToQueue(track)}
      className="
        flex
        items-center
        justify-center
        rounded-full
        bg-orange-100
        hover:bg-orange-200
        text-orange-700
        transition
        p-2
      "
      title="Add to queue"
    >
      <ListPlus size={20} />
    </button>
  );
}
