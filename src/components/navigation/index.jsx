import { menuData } from "./menuData";

export default function NavigationMenu() {
  const MenuItem = ({ label, url, name, subItems }) => {
    return (
      <li className={subItems ? "has-children" : ""}>
        {url ? <a href={url}>{name || label}</a> : <a href="#">{label}</a>}
        {subItems && (
          <ul className="sub-menu">
            {subItems.map((item, idx) => (
              <MenuItem
                key={idx}
                label={item.label}
                name={item.name}
                url={item.url}
                subItems={item.subItems}
              />
            ))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <div
      className="overlay-navigation-menu overlay-navigation-inactive"
      id="overlay-navigation-menu"
    >
      {/*=======  close icon  =======*/}
      <span className="close-icon overlay-menu-close-icon">
        <a href="#" id="overlay-menu-close-icon">
          <i className="fas fa-times" />
        </a>
      </span>
      {/*=======  End of close icon  =======*/}
      {/*=======  overlay navigation menu  =======*/}
      <div className="overlay-navigation-menu-container">
        <nav>
          <ul id="vertical-collapsible-menu">
            {menuData.map((item, idx) => (
              <MenuItem
                key={idx}
                label={item.label}
                url={item.url}
                name={item.name}
                subItems={item.subItems}
              />
            ))}
          </ul>
        </nav>
      </div>
      {/*=======  End of overlay navigation menu  =======*/}
    </div>
  );
}
