import ModulePlaceholder from '../../components/ModulePlaceholder';
import { MODULES } from '../../data/modules';

export default function IndependencePage() {
  const module = MODULES.find((m) => m.id === 'independence');
  return <ModulePlaceholder module={module} />;
}
