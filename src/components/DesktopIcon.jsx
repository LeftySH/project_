import SvgIcon from './SvgIcon.jsx';

export default function DesktopIcon({ id, label, on, off, isOn, dim, style, onClick, onPointerDown }) {
  return (
    <button
      type="button"
      className={`icon icon--${id}${dim ? ' is-dim' : ''}`}
      style={style}
      onClick={onClick}
      onPointerDown={onPointerDown}
      aria-label={`Open ${label}`}
      aria-pressed={isOn}
    >
      <SvgIcon icon={isOn ? on : off} />
    </button>
  );
}
