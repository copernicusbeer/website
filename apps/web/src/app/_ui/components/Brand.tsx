import Image from 'next/image';

import twMerge from '../utils/twMerge';
import Portrait from './Portrait';

interface Props {
  size: number;
  playful?: boolean;
  className?: string;
}

const Brand = ({ size, className, playful }: Props) => {
  const image = (
    <Image
      src="/images/logo.png"
      width={size}
      height={size}
      className={playful ? 'size-full' : className}
      alt=""
      unoptimized
    />
  );

  return (
    <>
      {playful ? (
        <span
          className={twMerge(
            'relative overflow-hidden rounded-full',
            className
          )}
        >
          {image}
          <Portrait />
        </span>
      ) : (
        image
      )}
      Copernicus
      <br />
      Beer
    </>
  );
};

export default Brand;
