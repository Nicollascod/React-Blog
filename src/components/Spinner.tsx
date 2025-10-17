export default function Spinner({ size = 24 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', border: '3px solid rgba(255,255,255,0.12)', borderTopColor: '#7c3aed', animation: 'spin 1s linear infinite' }} />
  );
}
