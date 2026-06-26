import { cardData } from "../data.jsx";
import Card from "./Card";

export default function Home() {
  return (
    <section id="home">
      <div className="container">
        <div className="home-header">
          <span>Welcome to EduVision</span>
          <h1>Unlock Your Learning Potential</h1>
          <p>
            Join thousands of students building real skills with expert-led
            courses. Learn at your own pace, anywhere, anytime.
          </p>
          <a href="#courses" className="btn btn-red">Explore Courses</a>
          <a href="#join-us" className="btn btn-transparent">Join For Free</a>
        </div>

        <div className="stats-row">
          <div className="stat">
            <h3>10k+</h3>
            <p>Active Students</p>
          </div>
          <div className="stat">
            <h3>50+</h3>
            <p>Online Courses</p>
          </div>
          <div className="stat">
            <h3>98%</h3>
            <p>Satisfaction Rate</p>
          </div>
          <div className="stat">
            <h3>20+</h3>
            <p>Expert Instructors</p>
          </div>
        </div>

        <div className="card-container">
          {cardData.map((card) => {
            const { title, id, bgColor, description, color, img } = card;
            return (
              <Card
                key={id}
                title={title}
                img={img}
                description={description}
                color={color}
                bgColor={bgColor}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
