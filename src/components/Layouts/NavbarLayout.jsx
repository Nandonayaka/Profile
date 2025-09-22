import Navbar from "../Fragments/navbar";

const NavbarLayout = (props) => {
    const {childern} = props;
    return (
        <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold">MyWebsite</h1>

        {/* Menu */}
        <ul className="flex gap-6">
            <Navbar></Navbar>
        </ul>
      </div>
       </nav>
    )
}

export default NavbarLayout;