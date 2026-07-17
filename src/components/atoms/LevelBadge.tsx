import type { CourseLevel } from "../../data/coursesMock";

interface LevelBadgeProps {
  level: CourseLevel;
}

function LevelBadge({ level }: LevelBadgeProps) {
  return (
    <span className={`catalog-level catalog-level-${level.toLowerCase()}`}>
      {level}
    </span>
  );
}

export default LevelBadge;