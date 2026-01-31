import Header from "./Header";

function About() {
  return (
    <>
      <Header
        title="Garden TSS"
        subtitle="reactJs UI Project"
      />

      <div className="about">
        <h2>About This Project</h2>
        <p>
          The project follows modern UI principles and helps students
          understand React fundamentals through practical implementation.
        </p>
      </div>
    </>
  );
}

export default About;
