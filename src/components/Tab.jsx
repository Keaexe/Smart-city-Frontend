import { Link } from "react-router";

function Tab({content}) {
  return (
    <Link to={content.path}>
      <p className="tooltip">
        {content.title}
        <span className="tooltip-text">{content.description}</span>
      </p>
    </Link>
  );
}

export default Tab;
