import { memo } from 'react';

const RUNNERS = [
  ['one', '🏃🏻‍♂️'], ['two', '🐕'], ['three', '🐈'], ['four', '🦆'], ['five', '🛸'], ['six', '🐒'], ['seven', '🐢'],
  ['eight', '🐑'], ['nine', '🐅'], ['ten', '🦌'], ['eleven', '🦖'], ['twelve', '🐳'], ['thirteen', '🐼'],
];

function BgScene({ runners = true }) {
  return (
    <div className="bg-scene" aria-hidden="true">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />
      <div className="bg-grid" />
      {runners && RUNNERS.map(([n, face]) => (
        <span key={n} className={'bg-cartoon-runner runner-' + n} aria-hidden="true">{face}</span>
      ))}
    </div>
  );
}

export default memo(BgScene);
