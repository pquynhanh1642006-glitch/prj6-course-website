import course1 from "../assets/images/course-1.jpg";
import course2 from "../assets/images/course-2.jpg";
import course3 from "../assets/images/course-3.jpg";
import course4 from "../assets/images/course-4.jpg";
import course5 from "../assets/images/course-5.jpg";
import course6 from "../assets/images/course-6.jpg";

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Course {
  id: string;
  title: string;
  instructor: string;
  thumbnail: string;
  category: string;
  level: CourseLevel;
  duration: string;
  students: number;
  rating: number;
  reviews: number;
  oldPrice: number;
  price: number;
}

export const coursesMock: Course[] = [
  {
    id: "react-foundation",
    title: "React Foundation: Build Your First Web App",
    instructor: "Emma Richardson",
    thumbnail: course1,
    category: "Development",
    level: "Beginner",
    duration: "4 Weeks",
    students: 438,
    rating: 4.8,
    reviews: 126,
    oldPrice: 39,
    price: 0,
  },
  {
    id: "modern-ui-design",
    title: "Modern UI Design for Digital Products",
    instructor: "Sophia Carter",
    thumbnail: course2,
    category: "Design",
    level: "Intermediate",
    duration: "6 Weeks",
    students: 286,
    rating: 4.9,
    reviews: 94,
    oldPrice: 69,
    price: 45,
  },
  {
    id: "creative-photography",
    title: "Creative Photography and Visual Storytelling",
    instructor: "Daniel Wilson",
    thumbnail: course3,
    category: "Photography",
    level: "Beginner",
    duration: "3 Weeks",
    students: 315,
    rating: 4.7,
    reviews: 78,
    oldPrice: 35,
    price: 24,
  },
  {
    id: "digital-business",
    title: "Digital Business Strategy for Beginners",
    instructor: "Olivia Martin",
    thumbnail: course4,
    category: "Business",
    level: "Intermediate",
    duration: "5 Weeks",
    students: 204,
    rating: 4.6,
    reviews: 61,
    oldPrice: 55,
    price: 39,
  },
  {
    id: "content-writing",
    title: "Professional Content Writing Essentials",
    instructor: "Michael Anderson",
    thumbnail: course5,
    category: "Writing",
    level: "Beginner",
    duration: "4 Weeks",
    students: 367,
    rating: 4.8,
    reviews: 107,
    oldPrice: 42,
    price: 0,
  },
  {
    id: "advanced-marketing",
    title: "Advanced Digital Marketing Campaigns",
    instructor: "Grace Thompson",
    thumbnail: course6,
    category: "Marketing",
    level: "Advanced",
    duration: "8 Weeks",
    students: 192,
    rating: 4.9,
    reviews: 83,
    oldPrice: 89,
    price: 59,
  },
];