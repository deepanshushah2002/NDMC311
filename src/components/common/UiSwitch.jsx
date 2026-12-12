import { UI_STYLES, useUi } from '../../context/UiContext';

/** Classic UI / Fun UI / Peacock UI switch. Used by every page in every interface. */
export default function UiSwitch() {
  const { ui, setUi } = useUi();
  return (
    <div className="ui-switch" role="group" aria-label="Choose interface style">
      {UI_STYLES.map((s) => (
        <button
          key={s.id}
          type="button"
          className={'sw' + (ui === s.id ? ' is-active' : '')}
          aria-pressed={ui === s.id}
          aria-current={ui === s.id ? 'page' : undefined}
          onClick={() => setUi(s.id)}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
