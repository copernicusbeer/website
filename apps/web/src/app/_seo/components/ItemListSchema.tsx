interface Props {
  name: string;
  items: { name: string; url: string; address?: string }[];
}

const ItemListSchema = ({ name, items }: Props) => {
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map(({ name, url, address }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      url,
      ...(address && { item: { '@type': 'Place', name, url, address } })
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(list).replace(/</g, '\\u003c')
      }}
    />
  );
};

export default ItemListSchema;
