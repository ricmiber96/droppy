import Image from "next/image";
import Link from "next/link";
import React from "react";

import "./components.css";

// type Props = {
//   // TODO: Define the component props
// };

const navIcons = [
  { name: "search", src: "/assets/icons/search.svg" },
  { name: "user", src: "/assets/icons/user.svg" },
  { name: "heart", src: "/assets/icons/black-heart.svg" },
];

export const Navbar: React.FC = () => {
  return (
    <header className="w-full p-4  text-white">
      <nav className="flex justify-between items-center px-6 md:px-20 py-4">
        <Link href="/" className="flex items-center gap-1 text-2xl font-bold">
          <Image
            src="/assets/icons/logo.svg"
            alt="Logo"
            width={32}
            height={32}
          />
          <p className="nav-logo">
            Drop
            <span className="text-primary">py</span>
            {" "}
          </p>
        </Link>
        <div className="flex items-center gap-6">
          {navIcons.map(icon => (
            <Image
              key={icon.name}
              src={icon.src}
              alt={icon.name}
              width={28}
              height={28}
              className="cursor-pointer hover:opacity-80 bg-white"
            />
          ))}
          <button
            type="button"
            className="px-4 py-2 rounded-10 bg-primary text-white font-semibold hover:opacity-90"
          >
            Sign In
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
