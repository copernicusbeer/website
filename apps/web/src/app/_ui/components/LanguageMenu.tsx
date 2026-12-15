import type { ReactNode } from 'react';

import Select from './Select/Select';
import SelectContent from './Select/SelectContent';
import SelectItem from './Select/SelectItem';
import SelectTrigger from './Select/SelectTrigger';

const options = [
  { value: 'nl', label: 'Nederlands' },
  { value: 'en', label: 'English' }
];

interface Props {
  icon: ReactNode;
  label: string;
  value: string;
  onChange: (language: string) => void;
}

const LanguageMenu = ({ label, value, icon, onChange }: Props) => (
  <Select
    items={options}
    value={value}
    onValueChange={(next) => {
      if (next !== null) onChange(next);
    }}
  >
    <SelectTrigger aria-label={label}>{icon}</SelectTrigger>
    <SelectContent side="top" align="end">
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

export default LanguageMenu;
