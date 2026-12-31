const TAPE_ITEMS = [
  'DETERMINISTIC REGRESSION',
  'STATE & EDGE COVERAGE',
  'API & SCHEMA CHECKS',
  'RELEASE GATES',
  'ROLLBACK READINESS',
] as const;

function TapeSequence({ copyKey, hidden }: { copyKey: string; hidden?: boolean }) {
  return (
    <div
      className={hidden ? 'qa-tape-group qa-tape-duplicate' : 'qa-tape-group'}
      aria-hidden={hidden || undefined}
    >
      {TAPE_ITEMS.map((item, idx) => (
        <span key={`${copyKey}-${idx}`} className="qa-tape-item">
          <span className={idx % 2 === 0 ? 'text-[#111111]' : 'text-[#686868]'}>{item}</span>
          <span aria-hidden="true" className="qa-tape-sep">
            ·
          </span>
        </span>
      ))}
    </div>
  );
}

export function QaMarqueeTape() {
  return (
    <section
      aria-label="QA engineering focus areas"
      tabIndex={0}
      className="qa-tape-band"
    >
      <div className="qa-tape-track">
        <TapeSequence copyKey="a" />
        <TapeSequence copyKey="b" hidden />
        <TapeSequence copyKey="c" hidden />
        <TapeSequence copyKey="d" hidden />
      </div>
    </section>
  );
}
