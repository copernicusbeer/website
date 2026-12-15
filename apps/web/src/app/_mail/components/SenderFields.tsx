import Input from '@/app/_ui/components/Input/Input';

interface Props {
  name: string;
  email: string;
}

const SenderFields = ({ name, email }: Props) => (
  <>
    <label>
      {name}
      <Input
        name="name"
        autoComplete="name"
        required
        maxLength={100}
        pattern=".*\S.*"
      />
    </label>
    <label>
      {email}
      <Input
        name="email"
        autoComplete="email"
        type="email"
        required
        maxLength={254}
      />
    </label>
    <input name="website" type="text" hidden tabIndex={-1} autoComplete="off" />
  </>
);

export default SenderFields;
