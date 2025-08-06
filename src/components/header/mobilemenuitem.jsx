import { Link } from 'react-router-dom';

const MobileMenuItem = ({ item }) => {
  const hasChildren = item.children && item.children.length > 0;

  return (
    <li>
      <Link to={item.href}>{item.label}</Link>
      {hasChildren && (
        <ul className="dl-submenu">
          {item.children.map((child, index) => (
            <MobileMenuItem item={child} key={index} />
          ))}
        </ul>
      )}
    </li>
  );
};


export default MobileMenuItem;
