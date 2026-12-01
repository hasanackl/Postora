import { useEffect, useId, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { rejectSchema } from '../../schemas/moderationSchemas'
import type { RejectFormValues } from '../../schemas/moderationSchemas'
import TextArea from '../common/TextArea'
import Button from '../common/Button'

type RejectDialogProps = {
  listingTitle: string
  onSubmit: (reason: string) => void
  onClose: () => void
}

function RejectDialog({ listingTitle, onSubmit, onClose }: RejectDialogProps) {
  const { t } = useTranslation()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RejectFormValues>({
    resolver: zodResolver(rejectSchema),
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
            {t('rejectDialog.title')}
          </h2>
          <p className="mt-1 text-sm text-muted">{t('rejectDialog.text', { title: listingTitle })}</p>
        </div>

        <TextArea
          label={t('rejectDialog.reason')}
          hint={t('rejectDialog.reasonHint')}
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
            {t('rejectDialog.submit')}
          </Button>
        </div>
      </form>
    </dialog>
  )
}

export default RejectDialog
