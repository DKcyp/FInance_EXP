import { cn } from '../../lib/utils';
import { LucideIcon } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  iconBgColor: string;
}

const SummaryCard = ({ title, value, change, changeType, icon: Icon, iconBgColor }: SummaryCardProps) => {
  const changeColorClass = {
    positive: 'text-success',
    negative: 'text-error',
    neutral: 'text-text-secondary',
  }[changeType];

  return (
    <div className="flex items-center justify-between rounded-xl bg-surface p-6 shadow-card animate-fade-in">
      <div>
        <p className="text-sm text-text-secondary">{title}</p>
        <h3 className="text-3xl font-bold text-text mt-1">{value}</h3>
        <p className={cn("text-sm mt-1", changeColorClass)}>{change}</p>
      </div>
      <div className={cn("flex h-12 w-12 items-center justify-center rounded-lg", iconBgColor)}>
        <Icon className="h-6 w-6 text-white" />
      </div>
    </div>
  );
};

export default SummaryCard;
