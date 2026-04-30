export type HomeProduct = {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  category: string;
  badge: string;
  sold: number;
  rating: number;
  image: string;
};

export type HomeCategory = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
};

export const featuredProducts: HomeProduct[] = [
  {
    id: 1,
    name: "NovaSound Pro Headphones",
    price: 179,
    oldPrice: 229,
    category: "Audio",
    badge: "-22%",
    sold: 112,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "PulseFit Smart Watch X2",
    price: 249,
    oldPrice: 299,
    category: "Wearables",
    badge: "Hot",
    sold: 84,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "AeroBook Lite 14 Laptop",
    price: 899,
    oldPrice: 999,
    category: "Computers",
    badge: "-10%",
    sold: 41,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "ZenCam 4K Action Camera",
    price: 319,
    oldPrice: 389,
    category: "Cameras",
    badge: "-18%",
    sold: 59,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
  },
];

export const categories: HomeCategory[] = [
  {
    id: 1,
    title: "Headphones",
    subtitle: "Wireless, over-ear, and gaming audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Smartphones",
    subtitle: "Latest devices from top brands",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Gaming",
    subtitle: "Consoles and pro accessories",
    image: "https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?auto=format&fit=crop&w=900&q=80",
  },
];
