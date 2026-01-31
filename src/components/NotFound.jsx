import { Link } from "react-router-dom";

function NotFound() {
  return (
    <>
      <div className="banners">
        <h1>Garden TSS</h1>
        <p>reactJs UI Project</p>
      </div>

      <div className="link">
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link>
      </div>

      <div className="about">
        <h2>404 - Page Not Found</h2>
        <p>
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <p>
          Please use the navigation above to return to a valid page.
        </p>
      </div>
    </>
  );
}

export default NotFound;
