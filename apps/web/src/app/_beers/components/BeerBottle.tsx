import Image from 'next/image';

import twMerge from '@/app/_ui/utils/twMerge';

import BeerCanvas from './BeerCanvas';
import BeerOrbit from './BeerOrbit';

interface Props {
  id: 'zero' | 'special';
  alt: string;
}

const BeerBottle = ({ id, alt }: Props) => {
  const special = id === 'special';

  return (
    <div
      className={twMerge(
        'relative isolate flex h-[min(68svh,48vw)] w-[min(100%,54svh)] items-center justify-center justify-self-center compact:h-[min(44svh,91vw)] compact:w-[min(80vw,40svh)]',
        special && 'order-last compact:order-first compact:h-[min(38svh,80vw)]'
      )}
    >
      <div
        className={twMerge(
          'absolute -z-10 aspect-square w-[78%] rounded-full',
          special ? 'bg-cap' : 'bg-stock'
        )}
      />
      <BeerOrbit reverse={special} />
      <BeerCanvas beer={id} image={alt}>
        <Image
          src={special ? '/images/devils-share.webp' : '/images/zero.webp'}
          alt=""
          width={520}
          height={1960}
          unoptimized
          className={twMerge(
            'beer-still relative h-full w-auto',
            special ? 'rotate-9' : '-rotate-9'
          )}
        />
      </BeerCanvas>
    </div>
  );
};

export default BeerBottle;
