import { useEffect, useId, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { reasonSchema } from '../../schemas/moderationSchemas'
import type { ReasonFormValues } from '../../schemas/moderationSchemas'
import TextArea from './TextArea'
import Button from './Button'

type ReasonDialogProps = {
  title: string
  message: string
  label: string
  hint: string
  submitLabel: string
  onSubmit: (reason: string) => void
  onClose: () => void
}

function ReasonDialog({ title, message, label, hint, submitLabel, onSubmit, onClose }: ReasonDialogProps) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReasonFormValues>({
    resolver: zodResolver(reasonSchema),
    defaultValues: { reason: '' },
  })

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="m-auto w-[min(480px,calc(100%-32px))] rounded-2xl bg-white p-6 text-ink backdrop:bg-ink/50"
    >
      <form noValidate onSubmit={handleSubmit((values) => onSubmit(values.reason))} className="flex flex-col gap-4">
        <div>
          <h2 id={titleId} className="font-heading text-xl font-bold">
            {title}
          </h2>
          <p className="mt-1 text-sm text-muted">{message}</p>
        </div>

        <TextArea
          label={label}
          hint={hint}
          rows={4}
          maxLength={300}
          autoFocus
          error={errors.reason?.message}
          {...register('reason')}
        />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" variant="danger">
            {submitLabel}
          </Button>
        </div>
      </form>
    </dialog>
  )
}

export default ReasonDialog