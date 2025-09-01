import { useState, type ChangeEvent, type FormEvent } from "react";
import { login } from "./service";
import { useAuth } from "./context";
import FormField from "../../../components/form-field";
import { useLocation, useNavigate } from "react-router";
import { AxiosError } from "axios";

function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { onLogin } = useAuth();

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [remember, setRemember] = useState(false); // ✅ checkbox
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const { email, password } = credentials;
  const disabled = !email || !password || isFetching;
  const [error, setError] = useState<{ message: string } | null>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setCredentials((prevCredentials) => ({
      ...prevCredentials,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      setIsFetching(true);
      await login(credentials, remember); // ✅ pasamos remember
      onLogin();
      const to = location.state?.from ?? "/";
      navigate(to, { replace: true });
    } catch (error) {
      if (error instanceof AxiosError) {
        setError({ message: error.response?.data?.message });
      }
    } finally {
      setIsFetching(false);
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h1 className="text-center mb-4">Login Page</h1>
      <form onSubmit={handleSubmit}>
        <FormField
          label="Email"
          type="email"
          name="email"
          value={email}
          onChange={handleChange}
          placeholder="tuemail@ejemplo.com"
        />

        <FormField
          label="Password"
          type="password"
          name="password"
          value={password}
          onChange={handleChange}
          placeholder="********"
        />
        <div className="form-check my-3">
          <input
            className="form-check-input"
            type="checkbox"
            id="remember"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="remember">
            Recordar contraseña
          </label>
        </div>

        <button
          type="submit"
          className="btn btn-primary shadow-sm px-3 py-2 w-100"
          disabled={disabled}
        >
          Login
        </button>
      </form>
      {error && (
        <div
          onClick={() => setError(null)}
          role="alert"
          className="alert alert-danger mt-3 cursor-pointer"
        >
          {error.message}
        </div>
      )}
    </div>
  );
}

export default LoginPage;
