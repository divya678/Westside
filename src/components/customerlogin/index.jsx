import { Link, useLocation } from "react-router-dom";
import LoginForm from "./login";
import RegisterComponent from "./sigin";

const LoginPage = () => {
  const location = useLocation();

  return (
    <>
      <div className="breadcrumb-area breadcrumb-bg-1 pt-50 pb-70 mb-130">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h1 className="breadcrumb-title">Customer login</h1>
              <ul className="breadcrumb-list">
                <li className="breadcrumb-list__item">
                  <Link to="/home">HOME</Link>
                </li>
                <li className="breadcrumb-list__item breadcrumb-list__item--active">
                  {location.pathname === "/register"
                    ? "Register"
                    : "Customer login"}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="login-area mb-130 mb-md-70 mb-sm-70 mb-xs-70 mb-xxs-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-md-50 mb-sm-50">
              {/* Optional link to switch between login/register */}
              {location.pathname === "/login" ? (
                <p>
                  <LoginForm />
                </p>
              ) : (
                <p>
                  <RegisterComponent />
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
