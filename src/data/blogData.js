import blog1 from "../assets/blog/blog-1.jpg";
import blog2 from "../assets/blog/blog-2.jpg";
import blog3 from "../assets/blog/blog-3.jpg";

export const blogData = [
  {
    id: "learnpress-wordpress-theme-2023",
    title: "Best LearnPress WordPress Theme Collection For 2023",
    image: blog1,
    author: "Determined-Poitras",
    date: "Jan 24, 2023",
    category: "Education",
    excerpt:
      "Looking for an amazing and well-functional LearnPress WordPress theme? Explore our recommended collection.",
    content: [
      "Online learning has become an important part of modern education. A well-designed learning website helps students access lessons easily and study anywhere.",
      "LearnPress is a useful learning management system for building online course websites. It supports courses, lessons, quizzes and student management.",
      "Choosing a suitable WordPress theme can improve both the appearance and usability of an education website.",
    ],
  },
  {
    id: "create-online-course",
    title: "How To Create An Online Course With LearnPress",
    image: blog2,
    author: "EduPress Team",
    date: "Feb 10, 2023",
    category: "Online Learning",
    excerpt:
      "Learn the basic steps needed to build and publish an online course using LearnPress.",
    content: [
      "Creating an online course begins with identifying the learning objectives and the target students.",
      "The course content should be divided into clear lessons so learners can follow the material step by step.",
      "After creating the lessons, teachers should test the course before publishing it to students.",
    ],
  },
  {
    id: "improve-online-learning",
    title: "Useful Tips To Improve Your Online Learning Experience",
    image: blog3,
    author: "Roe Smith",
    date: "Mar 18, 2023",
    category: "Study Tips",
    excerpt:
      "Simple study methods can help students remain focused and achieve better online learning results.",
    content: [
      "Online learning provides flexibility, but students need an effective study plan to stay productive.",
      "A quiet learning environment and a clear daily schedule can improve concentration.",
      "Students should also take short breaks and regularly review previous lessons.",
    ],
  },
];

export const getBlogById = (blogId) =>
  blogData.find((blog) => blog.id === blogId);