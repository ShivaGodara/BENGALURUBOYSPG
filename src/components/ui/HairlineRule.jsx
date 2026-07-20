/** 1px rule. Not centered, not decorated. */
export default function HairlineRule({ className = '', tone = 'light' }) {
  const color = tone === 'dark' ? 'bg-hairline-dark' : 'bg-hairline';
  return <div role="presentation" className={`h-px w-full ${color} ${className}`} />;
}
