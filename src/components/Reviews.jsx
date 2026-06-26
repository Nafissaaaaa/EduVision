import { ratingData } from "../data.jsx";
import SectionHeader from "./SectionHeader";
import Review from "./Review";

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="container">
        <SectionHeader
          title="Each and every client is important"
          description="Discover what our students are saying. Real feedback from learners who have experienced and benefited from our courses at EduVision."
        />
        <div className="ratings">
          {ratingData.map((rating) => {
            const { id, description, img, job, name, stars } = rating;
            return (
              <Review
                key={id}
                description={description}
                img={img}
                job={job}
                name={name}
                stars={stars}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
