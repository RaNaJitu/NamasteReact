const { useRouteError } = require("react-router-dom");
const Error = () => {
  const error = useRouteError();
  console.error(error);
  return (
    <div className="error-container">
      <h1 className="error-code">{error.status}</h1>
      <h2 className="error-message">{error.statusText}</h2>
      <p className="error-description">
        Oops! Something went wrong.
      </p>
    </div>
  );
}
export default Error;