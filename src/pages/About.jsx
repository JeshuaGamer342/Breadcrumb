import { Outlet } from "react-router-dom";

export default function About() {
  return (
    <div className="bg-[#EDBB99] p-2 w-96 h-96 flex flex-col items-center">
      <h1>About Page</h1>
      <Outlet />
    </div>
  );
}