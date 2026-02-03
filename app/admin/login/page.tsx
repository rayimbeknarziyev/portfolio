"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../contexts/AuthContext";

const AdminLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        router.push("/admin");
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="container">
        <div className="login-container">
          <div className="login-card card">
            <h1>Admin Login</h1>
            <p className="login-subtitle">
              Enter your credentials to access the admin panel
            </p>

            {error && <div className="error-message">{error}</div>}

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@gmail.com"
                  className="form-input"
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="admin1234"
                  className="form-input"
                  required
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Login"}
              </button>

              <div className="demo-credentials">
                <p>
                  <strong>Demo Credentials:</strong>
                </p>
                <p>Email: admin@gmail.com</p>
                <p>Password: admin1234</p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea, #764ba2);
          padding: 1rem;
        }

        .login-container {
          width: 100%;
          max-width: 420px;
          animation: fadeIn 0.6s ease-in-out;
        }

        .login-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          border-radius: 16px;
          padding: 2.5rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .login-card h1 {
          text-align: center;
          font-size: 1.8rem;
          color: #1f2937;
          margin-bottom: 0.5rem;
        }

        .login-subtitle {
          text-align: center;
          font-size: 0.95rem;
          color: #6b7280;
          margin-bottom: 2rem;
        }

        .error-message {
          background: #fee2e2;
          color: #b91c1c;
          padding: 0.75rem;
          border-radius: 10px;
          font-size: 0.9rem;
          text-align: center;
          border: 1px solid #fecaca;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.3rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #374151;
        }

        .form-input {
          padding: 0.75rem 0.9rem;
          border-radius: 10px;
          border: 1px solid #d1d5db;
          font-size: 0.95rem;
          transition: all 0.2s ease;
          outline: none;
        }

        .form-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.25);
        }

        .btn {
          margin-top: 0.5rem;
          padding: 0.8rem;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          color: white;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 20px rgba(99, 102, 241, 0.4);
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .demo-credentials {
          margin-top: 1.8rem;
          padding: 1rem;
          background: #f9fafb;
          border-radius: 12px;
          font-size: 0.85rem;
          color: #374151;
          border-left: 4px solid #6366f1;
        }

        .demo-credentials strong {
          color: #4f46e5;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 1.7rem;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminLoginPage;
