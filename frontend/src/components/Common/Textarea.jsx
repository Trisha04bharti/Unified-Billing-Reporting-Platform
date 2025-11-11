import './Textarea.css';

export default function Textarea({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  touched,
  required = false,
  placeholder,
  rows = 4,
  disabled = false,
  ...props
}) {
  const hasError = error && touched;

  return (
    <div className="form-group">
      {label && (
        <label htmlFor={name}>
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        className={`textarea ${hasError ? 'textarea-error' : ''}`}
        {...props}
      />
      {hasError && <span className="error-message">{error}</span>}
    </div>
  );
}
