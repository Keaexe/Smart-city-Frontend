import { NavLink } from "react-router";

function Tab({content}) {
  return (
    <NavLink to={content.path} className="tab">
      <p>
        {content.title}
        <span className="tooltip-text">{content.description}</span>
      </p>
    </NavLink>
  );
}

export default Tab;
