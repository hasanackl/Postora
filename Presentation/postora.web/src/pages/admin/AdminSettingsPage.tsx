import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDownload, faRotateLeft, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { useAppData } from '../../hooks/useAppData'
import { useToast } from '../../hooks/useToast'
import { toPublicUser } from '../../store/selectors'
import { downloadJson } from '../../utils/downloadJson'
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON, getCategoryColors } from '../../constants/categoryIcons'
import Switch from '../../components/common/Switch'
import Button from '../../components/common/Button'
import ConfirmDialog from '../../components/common/ConfirmDialog'

const boxClass = 'p-5 rounded-2xl bg-white border border-line flex flex-col gap-4'

function AdminSettingsPage() {
  const { t, i18n } = useTranslation()
  const { data, dispatch } = useAppData()
  const toast = useToast()
  const [isResetOpen, setIsResetOpen] = useState(false)
  const isTr = i18n.language === 'tr'

  function toggleOrder(categoryId: number, allowsOrder: boolean) {
    dispatch({ type: 'category/orderToggled', categoryId, allowsOrder })
    toast.success(allowsOrder ? 'toast.orderEnabled' : 'toast.orderDisabled')
  }

  function exportData() {
    const date = new Date().toISOString().slice(0, 10)
    downloadJson({ ...data, users: data.users.map(toPublicUser) }, `postora-data-${date}.json`)
    toast.success('toast.dataExported')
  }

  function confirmReset() {
    dispatch({ type: 'data/reset' })
    setIsResetOpen(false)
    toast.success('toast.dataReset')
  }

  return (
    <div className="flex flex-col gap-5">
      <title>{`${t('settings.title')} | Postora`}</title>

      <div>
        <h1 className="font-heading text-[26px] font-bold tracking-[-0.5px]">{t('settings.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('settings.subtitle')}</p>
      </div>

      <section className={boxClass}>
        <div>
          <h2 className="font-heading text-lg font-bold">{t('settings.ordersTitle')}</h2>
          <p className="text-sm text-muted">{t('settings.ordersText')}</p>
        </div>

        <ul className="divide-y divide-line">
          {data.categories.map((category) => {
            const colors = getCategoryColors(category.icon)
            const name = isTr ? category.nameTr : category.nameEn

            return (
              <li key={category.id} className="flex items-center gap-3 py-3">
                <span
                  className={`w-10 h-10 shrink-0 rounded-xl grid place-items-center ${colors.softClass} ${colors.textClass}`}
                >
                  <FontAwesomeIcon icon={CATEGORY_ICONS[category.icon] ?? DEFAULT_CATEGORY_ICON} />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{name}</p>
                  <p className="text-xs text-muted">
                    {category.allowsOrder ? t('settings.orderOn') : t('settings.orderOff')}
                  </p>
                </div>
                <Switch
                  checked={category.allowsOrder}
                  label={t('settings.orderSwitch', { name })}
                  onChange={(checked) => toggleOrder(category.id, checked)}
                />
              </li>
            )
          })}
        </ul>
      </section>

      <section className={boxClass}>
        <div>
          <h2 className="font-heading text-lg font-bold">{t('settings.dataTitle')}</h2>
          <p className="text-sm text-muted">{t('settings.exportText')}</p>
        </div>
        <div>
          <Button variant="secondary" onClick={exportData}>
            <FontAwesomeIcon icon={faDownload} />
            {t('settings.export')}
          </Button>
        </div>
      </section>

      <section className="p-5 rounded-2xl bg-white border-2 border-accent/40 flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <FontAwesomeIcon icon={faTriangleExclamation} className="mt-1 text-accent" />
          <div>
            <h2 className="font-heading text-lg font-bold">{t('settings.dangerTitle')}</h2>
            <p className="text-sm text-muted">{t('settings.resetText')}</p>
          </div>
        </div>
        <div>
          <Button variant="danger" onClick={() => setIsResetOpen(true)}>
            <FontAwesomeIcon icon={faRotateLeft} />
            {t('settings.reset')}
          </Button>
        </div>
      </section>

      <ConfirmDialog
        open={isResetOpen}
        title={t('settings.resetTitle')}
        message={t('settings.resetConfirm')}
        confirmLabel={t('settings.reset')}
        tone="danger"
        onConfirm={confirmReset}
        onCancel={() => setIsResetOpen(false)}
      />
    </div>
  )
}

export default AdminSettingsPage