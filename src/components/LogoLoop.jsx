/*
 * LogoLoop: an endless strip of tool names that pauses on hover.
 * Adapted from the React Bits "LogoLoop" component; the motion is CSS (.loop in styles.css).
 * The list is rendered twice so the strip can scroll by half its width and loop seamlessly.
 */
export default function LogoLoop({ items }) {
  const strip = items.map((name) => <span key={name}>{name}</span>);
  return (
    <div className="loop" role="img" aria-label={`Tools: ${items.join(', ')}`}>
      <div className="loop-t" aria-hidden="true">
        {strip}
        {strip}
      </div>
    </div>
  );
}
