import ModulePlaceholder from '../../components/ModulePlaceholder';
import { MODULES } from '../../data/modules';

export default function VectorOperationsPage() {
  const module = MODULES.find((m) => m.id === 'vector-operations');
  return <ModulePlaceholder module={module} />;
}
