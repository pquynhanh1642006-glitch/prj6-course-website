import type { CourseLevel } from "../../data/coursesMock";
import LevelBadge from "../atoms/LevelBadge";

interface CourseMetaProps {
  duration: string;
  students: number;
  level: CourseLevel;
}

function CourseMeta({ duration, students, level }: CourseMetaProps) {
  return (
    <div className="catalog-meta">
      <div className="catalog-meta-row">
        <span>
          <b>◷</b> {duration}
        </span>

        <span>
          <b>♟</b> {students} students
        </span>
      </div>

      <LevelBadge level={level} />
    </div>
  );
}

export default CourseMeta;