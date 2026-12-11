const Button = ({ name, isBeam = false, containerClass = '', href, onClick, type = 'button' }) => {
  const Element = href ? 'a' : 'button';
  const elementProps = href ? { href } : { type };

  return (
    <Element {...elementProps} className={`btn ${containerClass}`} onClick={onClick}>
      {isBeam && (
        <span className="relative flex h-3 w-3">
          <span className="btn-ping"></span>
          <span className="btn-ping_dot"></span>
        </span>
      )}
      {name}
    </Element>
  );
};

export default Button;
