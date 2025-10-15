import { FaSearch, FaFileContract  } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
        <h1 className="text-2xl font-bold">Recipe Calories</h1>
    </div>
  </div>
  <div className="navbar-center">
    <ul className="flex gap-x-15">
        <li><a>Home</a></li>
        <li><a>Recipes</a></li>
        <li><a>About</a></li>
        <li><a>Search</a></li>
    </ul>
  </div>
  <div className="navbar-end flex">
    <div className="relative w-64">
      <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        placeholder="Search..."
        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
     <div>
        <IoMdContact className="bg-[#0BE58A] text-4xl ml-3 rounded-2xl p-1"/>
     </div>
    <div>

    </div>
  </div>
</div>
        </div>
    );
};

export default Navbar;