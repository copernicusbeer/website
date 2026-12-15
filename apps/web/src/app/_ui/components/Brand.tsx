import Image from 'next/image';

interface Props {
  size: number;
  className?: string;
}

const Brand = ({ size, className }: Props) => (
  <>
    <Image
      src="/images/logo.png"
      width={size}
      height={size}
      className={className}
      alt=""
      unoptimized
    />
    Copernicus
    <br />
    Beer
  </>
);

export default Brand;
