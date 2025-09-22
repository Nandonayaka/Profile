import { Link } from "react-router-dom";

const Nav = (props) => {
    const {text} = props;
    return(
        
          <li>
            <Link to="/" className="hover:text-gray-200 font-bold text-lg">
              {text}
            </Link>
          </li>
         
        
    )
}

export default Nav;