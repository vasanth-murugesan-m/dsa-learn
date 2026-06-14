import {
  ArrowLeftRight,
  PanelsTopLeft,
  Search,
  Rabbit,
  Network,
  ArrowDownUp,
  GitMerge,
  Link2,
  GitFork,
  Layers,
  Boxes,
  Binary,
  Trophy,
  Merge,
  Backpack,
  Workflow,
  Code2,
  type LucideProps,
} from 'lucide-react';
import type { ComponentType } from 'react';

const map: Record<string, ComponentType<LucideProps>> = {
  ArrowLeftRight,
  PanelsTopLeft,
  Search,
  Rabbit,
  Network,
  ArrowDownUp,
  GitMerge,
  Link2,
  GitFork,
  Layers,
  Boxes,
  Binary,
  Trophy,
  Merge,
  Backpack,
  Workflow,
};

export function PatternIcon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = map[name] ?? Code2;
  return <Cmp {...props} />;
}
