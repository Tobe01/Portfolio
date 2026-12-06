import profile from "../../data/profile";
import Container from "../layout/Container";
import Reveal from "../ui/Reveal";
import conferenceImage from "../../../public/images/personal/IMG_5431.JPG";

function AboutSection() {
  const { about } = profile;

  return (
    <section className="section" id="about">
      <Container>
        <div className="about-card">
          <Reveal as="div" className="section-heading">
            <h2>{about.title}</h2>
          </Reveal>
          <div className="about-grid">
            <div className="about-content">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal as="p" delay={index * 50 + 40} key={paragraph}>
                  {paragraph}
                </Reveal>
              ))}
            </div>
            <Reveal as="div" className="about-focus" delay={140}>
              <a
                href="https://committers.app/nigeria?search=tobe&mode=contributions"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={conferenceImage} alt="TobeSpeaking" loading="lazy" />
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default AboutSection;
