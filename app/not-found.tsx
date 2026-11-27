import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section narrow center">
      <h1 className="page-title">Oops! This page has wandered off.</h1>
      <p className="muted">It might have been moved, or it never existed.</p>
      <Link href="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}
