/*
 * StarBorder: a pill link with soft lights travelling along its border.
 * Adapted from the React Bits "StarBorder" component; the animation is CSS (.star in styles.css).
 */
export default function StarBorder({ href, big = false, external = false, children }) {
  return (
    <a
      className={big ? 'star big' : 'star'}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      <span>{children}</span>
    </a>
  );
}
