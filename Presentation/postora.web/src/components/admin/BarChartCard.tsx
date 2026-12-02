import { useTranslation } from 'react-i18next'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { ChartItem } from '../../types/report'
import { CHART_COLORS } from '../../constants/chartColors'

type BarChartCardProps = {
  title: string
  items: ChartItem[]
  valueLabel: string
}

const ROW_HEIGHT = 40

function BarChartCard({ title, items, valueLabel }: BarChartCardProps) {
  const { t } = useTranslation()
  const chartHeight = items.length * ROW_HEIGHT + 16

  return (
    <section className="p-5 rounded-2xl bg-white border border-line flex flex-col gap-3">
      <h2 className="font-heading text-lg font-bold">{title}</h2>

      {items.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">{t('adminReports.noData')}</p>
      ) : (
        <div aria-hidden="true">
          <ResponsiveContainer width="100%" height={chartHeight}>
            <BarChart data={items} layout="vertical" margin={{ top: 8, right: 40, bottom: 8, left: 0 }}>
              <CartesianGrid horizontal={false} stroke={CHART_COLORS.grid} />
              <XAxis type="number" hide allowDecimals={false} />
              <YAxis
                type="category"
                dataKey="label"
                width={120}
                axisLine={false}
                tickLine={false}
                tick={{ fill: CHART_COLORS.text, fontSize: 13 }}
              />
              <Tooltip
                cursor={{ fill: CHART_COLORS.cursor }}
                contentStyle={{ borderRadius: 12, borderColor: CHART_COLORS.grid, fontSize: 13 }}
              />
              <Bar
                dataKey="value"
                name={valueLabel}
                fill={CHART_COLORS.bar}
                barSize={18}
                radius={[0, 4, 4, 0]}
                label={{ position: 'right', fill: CHART_COLORS.muted, fontSize: 12 }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {items.length > 0 && (
        <details>
          <summary className="cursor-pointer text-sm font-semibold text-primary">
            {t('adminReports.showTable')}
          </summary>
          <table className="mt-2 w-full text-sm">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="text-left text-muted">
                <th scope="col" className="py-1.5 font-medium">{t('adminReports.name')}</th>
                <th scope="col" className="py-1.5 font-medium text-right">{valueLabel}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.label} className="border-t border-line">
                  <td className="py-1.5">{item.label}</td>
                  <td className="py-1.5 text-right tabular-nums">{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </section>
  )
}

export default BarChartCard