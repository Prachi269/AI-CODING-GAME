import "../styles/auth.css";
import authImg from "../assets/auth.jpeg";

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-container">
      <div className="auth-image">
        <img src={authImg} alt="auth" />
      </div>

      <div className="auth-form">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
