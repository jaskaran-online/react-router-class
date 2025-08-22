import { Link } from "react-router";

export default function NotFound() {
  return (
    <div>
      <h1 className="text-3xl font-bold underline">
        NotFound
      </h1>
      <p>Page you are looking for is not available</p>
        <Link to="/">Go back to Home</Link>
    </div>
  )
}