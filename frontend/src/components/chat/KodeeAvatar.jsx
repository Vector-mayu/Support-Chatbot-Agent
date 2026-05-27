import { memo } from "react";
import kodeeRobot from "../../assets/kodee-robot.svg";
import { cn } from "../../utils/helpers";

function KodeeAvatar({ className, imageClassName }) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden rounded-2xl bg-blue-600 shadow-lift",
        className,
      )}
    >
      <img
        alt="Kodee assistant"
        className={cn("h-full w-full object-cover", imageClassName)}
        draggable="false"
        src={kodeeRobot}
      />
    </span>
  );
}

export default memo(KodeeAvatar);
