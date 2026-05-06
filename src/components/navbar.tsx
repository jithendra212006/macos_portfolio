"use client";

import dayjs from "dayjs";
import Image from "next/image";
import { navIcons, navLinks } from "@/lib/constants";

type NavLink = {
  id: number;
  name: string;
  type: string;
};

const Navbar = () => {
  return (
    <nav>
      <div>
        <Image src="/images/logo.svg" alt="logo" width={15} height={15} />
        <p className="font-bold">{`Jithendra's Portfolio`}</p>

        <ul className="font-semibold">
          {navLinks.map((link: NavLink) => (
            <li key={link.id}>
              <p>{link.name}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="ml-210">
        <ul>
          {navIcons.map(({ id, img }) => (
            <li key={id}>
              <img src={img} className="icon-hover" alt={`icon-${id}`} />
            </li>
          ))}
        </ul>

        <time>{dayjs().format("ddd MMM D h:mm A")}</time>
      </div>
    </nav>
  );
};

export default Navbar;
