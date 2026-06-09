export default function RadioGroup({ label, options, value, onChange }) {
  return (
    <div>
      {label && <div className="radio-group-label">{label}</div>}
      <div className="radio-group">
        {options.map(opt => (
          <label
            key={opt.value}
            className={`radio-option${value === opt.value ? ' selected' : ''}`}
          >
            <input
              type="radio"
              name={label}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
            />
            <span className="radio-custom">
              <span className="radio-dot" />
            </span>
            <span className="radio-label">{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
