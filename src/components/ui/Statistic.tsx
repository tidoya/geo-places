export type StatisticProps = {
  label: string;
  value: number | string;
};

export function Statistic({ label, value }: StatisticProps) {
  return (
    <div className="n-statistic">
      <span className="n-statistic__label">{label}</span>
      <span className="n-statistic__value">{value}</span>
    </div>
  );
}
