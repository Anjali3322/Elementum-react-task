import { useState } from "react";
import { FaAlignRight } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";

function Navbar() {
  const [hamburger, setHamburger] = useState(false);
  const hamburgerToggle = () => {
    setHamburger((prev) => !prev);
  };

  return (
    <nav className="py-4 px-4 md:px-18 flex  justify-between align-center bg-purple-100">
      <h2 className="text-2xl font-bold">Elementum</h2>
      <ul className="hidden md:flex gap-8 items-center font-medium">
        <li className="cursor">Home</li>
        <li className="cursor">Studio</li>
        <li className="cursor">Services</li>
        <li className="cursor">Contact</li>
        <li className="cursor">FAQs</li>
      </ul>

      <button className="block md:hidden" onClick={hamburgerToggle}>
        {hamburger ? <RxCross2 /> : <FaAlignRight />}
      </button>

      {hamburger && (
        <ul
          className="  bg-purple-100 rounded-lg flex flex-col
    items-center gap-4 py-3 md:hidden absolute top-17
    right-0 w-[35%] [&_a]:text-black z-1"
        >
          <li>
            {" "}
            <a href="#home">Home</a>{" "}
          </li>
          <li>
            {" "}
            <a href="#about">About</a>{" "}
          </li>
          <li>
            {" "}
            <a href="#skills">Skills</a>{" "}
          </li>
          <li>
            {" "}
            <a href="#projects">Projects</a>{" "}
          </li>
          <li>
            {" "}
            <a href="#experience">Experience</a>{" "}
          </li>
          <li>
            {" "}
            <a href="#contact">Contact</a>{" "}
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
