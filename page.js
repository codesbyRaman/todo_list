import Link from "next/link";
import "./globals.css";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">

      <h1>To Do Application</h1><br />
      <br />

      <Link href="/register">Register</Link>
      <br />
      <Link href="/login">Login</Link>
    </div>
  );
}