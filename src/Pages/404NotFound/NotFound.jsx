import React from "react";
import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate("/");
  };

  return (
    <>
      <div className="header-bottom">
        <div className="backimg-wrap">
          <div className="header-bottom__wrap">
            <div className="container">
              <div className="content-wrap-bottom">
                <h1 className="recipes-header-title">404 Not Found</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="not-found">
          <div className="not-found_wrap">
            <img src="/illustration.png" alt="img" />
            <h1>Oops! page not found</h1>
            <span>
              Ut consequat ac tortor eu vehicula. Aenean accumsan purus eros.
              Maecenas sagittis tortor at metus mollis
            </span>
            <button onClick={() => handleBackHome()}>Back to Home</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default NotFound;
