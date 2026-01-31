import { Link } from "react-router-dom";

function Header(props) {
  return (
    <>
      <div className="banner">
        <h1>{props.title}</h1>
        <p>{props.subtitle}</p>
      </div>

      <div className="link">
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link>

      </div>
    </>
  );
}

export default Header;
