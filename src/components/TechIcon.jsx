import brandIcons from "../assets/brandIcons";

// Shows a skill's logo: an image file, a brand mark, or (for concepts with
// no logo, such as SEO) a Phosphor glyph.
function TechIcon({ skill, className = "" }) {
  if (skill.icon) {
    return <img className={className} src={skill.icon} alt="" />;
  }
  if (skill.brand) {
    const { color, path } = brandIcons[skill.brand];
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill={color ?? "currentColor"}
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
    );
  }
  return <i className={`ph-bold ${skill.glyph} ${className}`} aria-hidden="true"></i>;
}

export default TechIcon;
