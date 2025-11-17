import { Link } from "react-router-dom";

type Crumb = {
  label: string;
  to?: string;
};

type BreadcrumbProps = {
  items: Crumb[];
};

const Breadcrumb = ({ items }: BreadcrumbProps): JSX.Element => (
  <nav aria-label="breadcrumb">
    <ol className="breadcrumb mb-0">
      {items.map((item, index) => (
        <li
          key={`${item.label}-${index}`}
          className={`breadcrumb-item ${index === items.length - 1 ? "active" : ""}`}
        >
          {item.to && index !== items.length - 1 ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            item.label
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export default Breadcrumb;
