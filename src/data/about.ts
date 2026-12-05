const assets = new Set(Object.keys(import.meta.glob("/public/images/about/*.{webp,svg}", { query: "?url" })));

function aboutAsset(name: string) {
  const src = `/images/about/${name}`;
  return assets.has(`/public${src}`) ? src : undefined;
}

export const aboutPhotography = {
  main: aboutAsset("history-main.webp"),
  secondary: aboutAsset("history-secondary.webp"),
  stamp: aboutAsset("cultural-stamp.svg"),
};
