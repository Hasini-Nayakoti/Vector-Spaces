import ModulePlaceholder from '../../components/ModulePlaceholder';
import { MODULES } from '../../data/modules';

export default function SubspacesPage() {
  const module = MODULES.find((m) => m.id === 'subspaces');
  return <ModulePlaceholder module={module} />;
}
