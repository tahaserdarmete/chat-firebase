import {Link} from "react-router-dom";

const Header = ({user, room}) => {
  return (
    <div className="flex justify-between items-center p-5 border border-gray-200 shdow-lg">
      <p>{user.displayName}</p>

      <p className="font-semibold">{room}</p>

      <Link to="/" className="btn">
        Farklı Oda
      </Link>
    </div>
  );
};

export default Header;
