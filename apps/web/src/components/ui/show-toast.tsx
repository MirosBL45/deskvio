import { toast } from 'sonner';
import { ToastCard, type IToastCardProps } from '@/components/ui/ToastCard';

export function showToast(content: Omit<IToastCardProps, 'onDismiss'>) {
  return toast.custom((id) => <ToastCard {...content} onDismiss={() => toast.dismiss(id)} />);
}
