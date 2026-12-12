import ModulePlaceholder from '../../components/ModulePlaceholder';
import { MODULES } from '../../data/modules';

export default function BasisDimensionPage() {
  const module = MODULES.find((m) => m.id === 'basis-dimension');
  return <ModulePlaceholder module={module} />;
}
