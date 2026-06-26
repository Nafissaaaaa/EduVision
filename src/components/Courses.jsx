import SectionHeader from "./SectionHeader";
import { coursesData } from "../data.jsx";
import Course from "./Course";

export default function Courses() {
  return (
    <section id="courses">
      <div className="container">
        <SectionHeader
          title="Make Online Education Accessible"
          description="Education is the most powerful tool to unlock potential, ignite curiosity, and shape a brighter future. At EduVision, we believe in making learning accessible, engaging, and transformative, empowering students to achieve their dreams."
        />
        <div className="courses-container">
          {coursesData.map((course) => {
            const { department, description, discount, duration, id, img, lessons, price, rating, sales, title } = course;
            return (
              <Course
                key={id}
                department={department}
                description={description}
                discount={discount}
                duration={duration}
                img={img}
                lessons={lessons}
                price={price}
                rating={rating}
                sales={sales}
                title={title}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
