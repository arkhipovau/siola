const tile = 'M0 -29 51 0 0 29 -51 0Z';

function Sheet({ y, active, children }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path d={tile} opacity={active ? 1 : .86} />
      {children}
    </g>
  );
}

export default function RoleMark({ role }) {
  const approval = role === 'contractors';
  const request = role === 'suppliers';
  return (
    <svg className={`role-mark role-mark--${role}`} viewBox="-76 -74 152 148" fill="none"
      stroke="currentColor" strokeWidth={.85} strokeLinejoin="miter" aria-hidden="true">
      {approval ? (
        <>
          {[33,23,13,3].map(y => <Sheet key={y} y={y} />)}
          <g className="role-align">
            <Sheet y={-30} active>
              <path className="role-check" d="M-5 -.25l3.25 2.6 6.75 -4.9" pathLength="1" stroke="currentColor" />
            </Sheet>
          </g>
        </>
      ) : request ? (
        <>
          <Sheet y={37} /><Sheet y={27} />
          <g className="role-select">
            <Sheet y={0} active />
          </g>
          <g className="role-lift">
            <Sheet y={-16} /><Sheet y={-26} /><Sheet y={-36} />
          </g>
        </>
      ) : (
        <>
          <g transform="translate(23 23) scale(.84)">
            <Sheet y={19} /><Sheet y={9} /><Sheet y={-1} active />
          </g>
          <g transform="translate(-23 -30) scale(.84)">
            <Sheet y={12} /><Sheet y={2} /><Sheet y={-8} />
          </g>
          <path d="M-23 -16V1L23 27" stroke="currentColor" />
          <circle className="role-transfer" r="2.5" fill="white" stroke="none" cx="23" cy="27" />
        </>
      )}
    </svg>
  );
}
