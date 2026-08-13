export type EmptyProps = {
  description?: string;
};

export function Empty({ description }: EmptyProps) {
  return (
    <div className="n-empty">
      <span className="n-empty__icon" aria-hidden="true" />
      {description && <p className="n-empty__description">{description}</p>}
    </div>
  );
}
