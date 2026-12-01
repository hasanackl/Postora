import { useId } from 'react'
import type { ComponentProps } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { controlClass, controlErrorClass, controlNormalClass } from '../../constants/formClasses'
import FormField from './FormField'

type TextInputProps = ComponentProps<'input'> & {
  label: string
  error?: string
  hint?: string
  icon?: IconDefinition
}

function TextInput({ label, error, hint, icon, id, className = '', ...rest }: TextInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  let describedBy: string | undefined
  if (error) describedBy = `${inputId}-error`
  else if (hint) describedBy = `${inputId}-hint`

  return (
    <FormField id={inputId} label={label} error={error} hint={hint}>
      <div className="group relative">
        {icon && (
          <FontAwesomeIcon
            icon={icon}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted transition group-focus-within:text-primary"
          />
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`h-11 ${icon ? 'pl-10 pr-3.5' : 'px-3.5'} ${controlClass} ${error ? controlErrorClass : controlNormalClass} ${className}`}
          {...rest}
        />
      </div>
    </FormField>
  )
}

export default TextInput