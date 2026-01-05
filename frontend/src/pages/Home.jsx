import "../styles/home.css";
import heroImg from "../assets/coding banner.jpg"; // optional

const Home = () => {
  return (
    <div className="home">
      <div className="home-left">
        <h2>Learn Coding Like a Game</h2>
        <p>
          Solve problems, earn XP, build streaks and get job-ready with
          real-world coding challenges.
        </p>
      </div>

      <div className="home-right">
        <img src={heroImg} alt="Coding game" />
      </div>
    </div>
  );
};

export default Home;
