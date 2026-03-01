import React, { useId, useMemo } from 'react'

// Controlled input with floating label and optional prefix (e.g. ₹)
export default function Input({
  id, label, value, onChange, name, type = 'text', prefix, error, required, placeholder = '', onBlur, inputMode, ...rest
}){
  const uid = useId()
  const inputId = id || `input-${uid}`

  const hasValue = useMemo(() => value !== undefined && value !== null && String(value) !== '', [value])

  return (
    <div className={`ui-field ${error ? 'has-error' : ''}`}>
      <div className={`ui-input ${prefix ? 'with-prefix' : ''}`}>
        {prefix && <span className="ui-input__prefix">{prefix}</span>}
        <input
          id={inputId}
          name={name}
          value={value}
          onChange={(e)=>{
            // normalize numeric inputs sent as string
            if (type === 'number') {
              const val = e.target.value
              onChange && onChange({ target: { name, value: val } })
            } else {
              onChange && onChange(e)
            }
          }}
          onBlur={onBlur}
          type={type === 'number' ? 'text' : type}
          inputMode={inputMode || (type === 'number' ? 'numeric' : undefined)}
          placeholder=" "
          aria-invalid={!!error}
          {...rest}
          className="ui-input__control"
        />
        <label htmlFor={inputId} className={`ui-input__label ${hasValue ? 'float' : ''}`}>{label}{required ? ' *' : ''}</label>
      </div>
      {error && <div className="ui-input__error">{error}</div>}
    </div>
  )
}
