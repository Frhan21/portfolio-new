import { LucideIcon } from 'lucide-react';
import {
  ButtonHTMLAttributes,
  FC,
  InputHTMLAttributes,
  ReactNode,
} from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: LucideIcon;
}

export const Input: FC<InputProps> = ({ icon: Icon, ...props }) => (
  <div className="relative mb-4">
    {Icon && (
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
    )}
    <input
      className="w-full rounded-lg border border-border bg-[var(--dashboard-elevated)] py-3 pr-3 text-sm text-foreground caret-[#fe7743] transition-all duration-300 outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-[#fe7743]/50"
      style={{ paddingLeft: Icon ? '2.5rem' : '0.75rem' }}
      {...props}
    />
  </div>
);

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export const Button: FC<ButtonProps> = ({ children, ...props }) => {
  return (
    <button
      className="w-full cursor-pointer rounded-lg bg-[#fe7743] px-4 py-3 font-bold text-[#10171c] transition-all duration-200 hover:bg-[#ff9e70] disabled:cursor-not-allowed disabled:opacity-50"
      {...props}
    >
      {children}
    </button>
  );
};
