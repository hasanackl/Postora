import { useId } from 'react'
import type { ComponentProps } from 'react'
import { controlClass, controlErrorClass, controlNormalClass } from '../../constants/formClasses'
import FormField from './FormField'

type SelectInputProps = ComponentProps<'select'> & {
  label: string
  error?: string
  hint?: string
  placeholder?: string
}

function SelectInput({ label, error, hint, placeholder, id, className = '', children, ...rest }: SelectInputProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId

  let describedBy: string | undefined
  if (error) describedBy = `${selectId}-error`
  else if (hint) describedBy = `${selectId}-hint`

  return (
    <FormField id={selectId} label={label} error={error} hint={hint}>
      <select
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`h-11 px-3.5 ${controlClass} ${error ? controlErrorClass : controlNormalClass} ${className}`}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {children}
      </select>
    </FormField>
  )
}

export default SelectInput
