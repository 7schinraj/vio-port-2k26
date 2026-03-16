import './Button.css';

function Button({ children, variant = 'primary', href, onClick, icon, ...props }) {
  const className = `btn btn--${variant}`;

  if (href) {
    return (
      <a href={href} className={className} {...props}>
        {icon && <span className="btn__icon">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button className={className} onClick={onClick} {...props}>
      {icon && <span className="btn__icon">{icon}</span>}
      {children}
    </button>
  );
}

export default Button;
