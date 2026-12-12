import { useUi } from '../context/UiContext';
import ClassicPayment from '../components/classic/ClassicPayment';
import PeacockPayment from '../components/peacock/PeacockPayment';

export default function PaymentPage() {
  const { ui } = useUi();
  return ui === 'peacock' ? <PeacockPayment /> : <ClassicPayment />;
}
