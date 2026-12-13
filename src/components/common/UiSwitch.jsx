import { UI_STYLES, useUi } from '../../context/UiContext';

/** Interface switch. The interface you are in is not shown, only the ones you can go to. */
export default function UiSwitch() {
  const { ui, setUi } = useUi();
  return (
    <div className="ui-switch" role="group" aria-label="Switch interface style">
      {UI_STYLES.filter((s) => s.id !== ui).map((s) => (
        <button key={s.id} type="button" className={'sw sw-' + s.id} onClick={() => setUi(s.id)}>
          {s.label}
        </button>
      ))}
    </div>
  );
}
