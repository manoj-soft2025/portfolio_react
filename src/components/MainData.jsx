import manojPic from "../assets/manojPic.jpg";

function MainData() {
  return (
    <div className="manoj">
      <div className="manoj-text">
        <h1>Hello, I'm Manoj</h1>

        <h2>React Developer</h2>

        <p>
          I create beautiful and responsive web applications using
          React.js and modern web technologies.
        </p>

        <button>View Projects</button>
      </div>

      <div className="manoj-image">
        <img
          src={manojPic}
          alt="profile"
        />
      </div>
    </div>
  );
}

export default MainData;