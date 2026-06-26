import { CiMap } from "react-icons/ci";
import { FaImages, FaCreditCard } from "react-icons/fa";

export const cardData = [
  {
    id: 1,
    img: <CiMap />,
    title: "Books Library",
    description: "Access thousands of curated resources and books to support your learning journey at any level.",
    color: "#E74040",
    bgColor: "#FFDCD1",
  },
  {
    id: 2,
    img: <FaImages />,
    title: "Market Analysis",
    description: "Stay ahead with real-time market insights and data-driven course recommendations.",
    color: "#2DC071",
    bgColor: "#B9EAA8",
  },
  {
    id: 3,
    img: <FaCreditCard />,
    title: "50+ Online Courses",
    description: "Choose from over 50 expert-crafted courses across design, technology, and business.",
    color: "#23A6F0",
    bgColor: "#B2E3FF",
  },
];

export const coursesData = [
  {
    id: 1,
    img: "./Graphic_design.jfif",
    department: "Graphic Design",
    title: "UI & UX Design",
    rating: "4.7",
    description:
      "Unlock your creativity with our UI & UX course! Learn essential design principles, master industry-leading tools, and create stunning visuals to bring your ideas to life.",
    sales: "80",
    price: "$11.99",
    discount: "$4.99",
    duration: "22hr 30min",
    lessons: "64 Lessons",
  },
  {
    id: 2,
    img: "./Web_development.jfif",
    department: "Development",
    title: "Full-Stack Web Development",
    rating: "4.9",
    description:
      "Master both front-end and back-end technologies. Build real-world projects using React, Node.js, and MongoDB to become a complete web developer.",
    sales: "120",
    price: "$14.99",
    discount: "$6.99",
    duration: "35hr 00min",
    lessons: "90 Lessons",
  },
  {
    id: 3,
    img: "./Data_science.jfif",
    department: "Data Science",
    title: "Python for Data Science",
    rating: "4.8",
    description:
      "Dive into data analysis, visualization, and machine learning with Python. Use Pandas, NumPy, and Scikit-learn to extract insights from real datasets.",
    sales: "95",
    price: "$12.99",
    discount: "$5.49",
    duration: "28hr 15min",
    lessons: "75 Lessons",
  },
];

export const ratingData = [
  {
    id: 1,
    stars: "★ ★ ★ ★ ★",
    img: "./person1.avif",
    description:
      "This course exceeded my expectations! The content was well-organized, the explanations were clear, and the hands-on projects helped me build real-world skills. Highly recommend it!",
    name: "Gamal Mahmoud",
    job: "Software Engineer",
  },
  {
    id: 2,
    stars: "★ ★ ★ ★ ☆",
    img: "./person2.jpg",
    description:
      "EduVision transformed my career. I went from zero to building full-stack apps in just 3 months. The instructors are top-notch and very supportive.",
    name: "Omar Mohamed",
    job: "Developer",
  },
  {
    id: 3,
    stars: "★ ★ ★ ★ ★",
    img: "./person3.avif",
    description:
      "The UI/UX course gave me the skills to land my dream job as a designer. The platform is amazing and the community is very helpful and welcoming.",
    name: "Sara Ahmed",
    job: "UI Designer",
  },
];
