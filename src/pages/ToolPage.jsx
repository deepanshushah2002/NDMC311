import { useUi } from '../context/UiContext';
import ClassicTool from '../components/classic/ClassicTool';
import PeacockTool from '../components/peacock/PeacockTool';

// key = interface, so switching Classic <-> Fun <-> Peacock mounts a fresh tool (and fresh engine)
export default function ToolPage() {
  const { ui } = useUi();
  return ui === 'peacock' ? <PeacockTool key="peacock" /> : <ClassicTool key="classic" />;
}
