import { NavLink } from "react-router-dom";

const Navlinks = [
  {
    id: 1,
    name: "Home",
    href: "/",
  },
  {
    id: 2,
    name: "Doctors",
    href: "/doctors",
  },
  {
    id: 2,
    name: "About Us",
    href: "/about",
  },
  {
    id: 2,
    name: "Admission",
    href: "/admission",
  },
  {
    id: 2,
    name: "Contact",
    href: "/contact",
  },
];

function Navbar() {
  return (
    <header className="flex items-center justify-between w-full px-20 py-5 shadow-sm">
      <div>
        <NavLink to={"/"}>
          <img src="/Horseedloogo-2.jpg" className="w-44" />
        </NavLink>
      </div>
      {/* <div className="flex flex-row gap-64"> */}
      <nav className="flex">
        <ul className="flex items-center gap-10 text-xl">
          {Navlinks.map((link) => (
            <li key={link.id}>
              <NavLink to={link.href}>{link.name}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        {/* <button className="w-[150px] h-[43px] rounded-sm">Login</button> */}
        <button className="bg-green-600 text-white w-[150px] h-[43px] rounded-full font-medium">
          Appointment
        </button>
      </div>
      {/* </div> */}
    </header>
  );
}
export default Navbar;
