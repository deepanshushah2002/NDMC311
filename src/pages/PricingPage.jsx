import { useUi } from '../context/UiContext';
import ClassicPricing from '../components/classic/ClassicPricing';
import PeacockPricing from '../components/peacock/PeacockPricing';

export default function PricingPage() {
  const { ui } = useUi();
  return ui === 'peacock' ? <PeacockPricing /> : <ClassicPricing key="classic" />;
}
