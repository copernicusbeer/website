import BeerCanvas from './BeerCanvas';
import BeerOrbit from './BeerOrbit';

interface Props {
  image: string;
}

const IpaPair = ({ image }: Props) => {
  return (
    <div className="beer-pair relative isolate flex items-center justify-center justify-self-center">
      <div className="absolute -z-10 aspect-square w-[74%] translate-y-[7%] rounded-full bg-cap compact:w-[67%]" />
      <BeerOrbit />
      <div className="absolute bottom-[1%] h-[6%] w-[75%] bg-[radial-gradient(ellipse_closest-side,#26110b66,transparent)]" />
      <BeerCanvas beer="ipa" image={image}>
        <div className="beer-still absolute inset-0 bg-[url(/images/pair.webp)] bg-contain bg-center bg-no-repeat" />
      </BeerCanvas>
    </div>
  );
};

export default IpaPair;
