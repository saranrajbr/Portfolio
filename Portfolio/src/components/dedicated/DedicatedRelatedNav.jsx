import { Link } from 'react-router-dom';

export default function DedicatedRelatedNav({ items, label = 'Related portfolio pages' }) {
  return (
    <nav className="related-nav" aria-label={label}>
      {items.map((item) => (
        <Link key={item.to} to={item.to}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
