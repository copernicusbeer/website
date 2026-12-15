import origin from '../data/origin';

const pageUrls = (slug: string) => {
  const path = slug ? slug + '/' : '';

  return { nl: origin + '/nl/' + path, en: origin + '/en/' + path };
};

export default pageUrls;
