import { Select } from '@base-ui/react/select';

const SelectContent = ({ children, ...props }: Select.Positioner.Props) => (
  <Select.Portal>
    <Select.Positioner
      alignItemWithTrigger={false}
      sideOffset={8}
      className="z-50"
      {...props}
    >
      <Select.Popup className="max-h-(--available-height) overflow-auto rounded-3xl bg-ink p-1.5 text-stock ring-1 ring-stock/25">
        {children}
      </Select.Popup>
    </Select.Positioner>
  </Select.Portal>
);

export default SelectContent;
