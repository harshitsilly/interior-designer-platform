export default function LoadingWorkspace() {
  return <section className="cs-loading" role="status">
    <p><span className="cs-spinner" aria-hidden="true" /> Opening workspace…</p>
    <div aria-hidden="true" className="cs-loading-cards"><div /><div /><div /></div>
  </section>;
}
