type MotifKind = "leaves" | "flower" | "harvest" | "geometry" | "sun" | "vine";

// Original decorative interpretations, not reproductions of traditional artworks.
export function JharkhandMotif({kind="leaves",className=""}:{kind?:MotifKind;className?:string}) {
  return <svg className={className} viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {kind==="leaves" && <><path d="M120 216V30M120 180L64 145M120 145L176 110M120 110L64 75M120 75L164 40"/>{[0,1,2].map(i=><g key={i} transform={`translate(0 ${i*52})`}><path d="M120 68C75 73 43 45 43 24C78 24 108 37 120 68ZM120 94C165 99 197 71 197 50C162 50 132 63 120 94Z"/><path d="M54 34L110 62M65 30L70 42M79 34L84 49M93 40L98 56M186 60L130 88M175 56L170 68M161 60L156 75M147 66L142 82"/></g>)}<path d="M99 223H141M105 232H135"/></>}
    {kind==="flower" && <><circle cx="120" cy="120" r="22"/><circle cx="120" cy="120" r="31"/>{Array.from({length:8},(_,i)=><g key={i} transform={`rotate(${i*45} 120 120)`}><path d="M111 88Q80 48 120 13Q160 48 129 88M120 28V82"/><circle cx="120" cy="48" r="4"/><path d="M112 61L120 69L128 61"/></g>)}</>}
    {kind==="harvest" && <><path d="M120 223V28M115 217Q80 150 54 74M125 217Q160 150 186 74"/>{[0,1,2,3,4].map(i=><g key={i} transform={`translate(0 ${i*31})`}><path d="M120 55Q89 55 91 30Q114 30 120 55ZM120 69Q151 69 149 44Q126 44 120 69Z"/></g>)}<path d="M47 89L31 72L33 99L59 113M57 115L40 105L45 130L70 141M193 89L209 72L207 99L181 113M183 115L200 105L195 130L170 141M97 225H143"/></>}
    {kind==="sun" && <><circle cx="120" cy="120" r="40"/><circle cx="120" cy="120" r="29"/>{Array.from({length:16},(_,i)=><g key={i} transform={`rotate(${i*22.5} 120 120)`}><path d="M113 73L120 14L127 73M120 22V61"/><circle cx="120" cy="91" r="3"/></g>)}<path d="M120 98L142 120L120 142L98 120Z"/></>}
    {kind==="vine" && <><path d="M120 224C45 180 193 144 120 99C73 68 110 28 120 16M120 224C195 180 47 144 120 99C167 68 130 28 120 16"/>{[0,1,2].map(i=><g key={i} transform={`translate(0 ${i*61})`}><path d="M104 60Q48 72 30 28Q82 15 104 60ZM136 60Q192 72 210 28Q158 15 136 60ZM39 32L95 56M201 32L145 56"/><circle cx="120" cy="76" r="6"/><path d="M53 31L58 41M68 32L74 48M187 31L182 41M172 32L166 48"/></g>)}</>}
    {kind==="geometry" && <><path d="M120 12L228 120L120 228L12 120ZM120 37L203 120L120 203L37 120ZM120 66L174 120L120 174L66 120ZM120 94L146 120L120 146L94 120Z"/>{[0,1,2,3].map(i=><g key={i} transform={`rotate(${i*90} 120 120)`}><path d="M103 45L120 28L137 45M88 60L98 50M79 69L89 59M70 78L80 68M61 87L71 77"/><circle cx="120" cy="80" r="3"/></g>)}<circle cx="120" cy="120" r="5"/></>}
  </g></svg>;
}

export function JharkhandBackdrop() {
  return <div className="hero-jharkhand" aria-hidden="true">
    <JharkhandMotif kind="leaves" className="backdrop-motif motif-left"/>
    <JharkhandMotif kind="harvest" className="backdrop-motif motif-right"/>
    <JharkhandMotif kind="flower" className="backdrop-motif motif-center"/>
    <svg className="motif-border" viewBox="0 0 1200 100" fill="none" preserveAspectRatio="xMidYMid meet"><g stroke="currentColor" strokeWidth="1.5">{Array.from({length:20},(_,i)=><g key={i} transform={`translate(${i*60} 0)`}><path d="M0 50L30 20L60 50L30 80ZM14 50L30 34L46 50L30 66Z"/><circle cx="30" cy="50" r="3"/></g>)}</g></svg>
  </div>;
}
