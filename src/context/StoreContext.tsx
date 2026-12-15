import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS as INITIAL_PRODUCTS, Product } from '../data/products';
import { SavedAddress } from '../components/checkout/AddAddressModal';
import { SavedCard } from '../components/checkout/AddCardModal';

export interface CartItem {
  key: string;
  productId: string;
  variantLabel?: string;
  unitPrice: number;
  unitMrp: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: string;
  items: CartItem[];
  totalPaid: number;
  paymentMethod: string;
  installSlot: string;
  address: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  gstin?: string;
}

interface ToastMessage {
  id: number;
  text: string;
  productImage?: string;
}

interface StoreContextValue {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  resetCatalog: () => void;

  user: CustomerUser | null;
  authModalOpen: boolean;
  authModalTab: 'login' | 'signup';
  setAuthModalOpen: (open: boolean, tab?: 'login' | 'signup') => void;
  loginCustomer: (emailOrPhone: string, password: string) => { ok: boolean; error?: string };
  signupCustomer: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => { ok: boolean; error?: string };
  logoutCustomer: () => void;
  updateCustomerProfile: (patch: Partial<CustomerUser>) => void;

  adminAuthed: boolean;
  loginAdmin: (email: string, password: string) => { ok: boolean; error?: string };
  logoutAdmin: () => void;

  savedAddresses: SavedAddress[];
  addSavedAddress: (addr: SavedAddress) => void;
  removeSavedAddress: (id: string) => void;
  savedCards: SavedCard[];
  addSavedCard: (card: SavedCard) => void;
  removeSavedCard: (id: string) => void;

  recentlyViewed: string[];
  trackProductView: (productId: string) => void;

  cart: CartItem[];
  totalItems: number;
  totalMrp: number;
  totalSale: number;
  totalDiscount: number;
  couponCode: string;
  couponDiscount: number;
  pincode: string;
  wishlist: string[];
  compareIds: string[];
  orders: OrderRecord[];
  buyNowItem: CartItem | null;
  toast: ToastMessage | null;
  wishlistOpen: boolean;
  compareOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  setPincode: (pin: string) => void;
  addToCart: (
    product: Product,
    opts?: { variantLabel?: string; unitPrice?: number; unitMrp?: number; quantity?: number }
  ) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { valid: boolean; message: string };
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  setBuyNowItem: (item: CartItem | null) => void;
  placeOrderRecord: (order: Omit<OrderRecord, 'id' | 'date' | 'status'>) => OrderRecord;
  updateOrderStatus: (orderId: string, status: string) => void;
  dismissToast: () => void;
  getProductById: (id: string) => Product | undefined;
}

const DEFAULT_CART: CartItem[] = [];

const DEFAULT_ORDERS: OrderRecord[] = [
  {
    id: 'RS-2026-7924',
    date: '14 Dec 2026',
    status: 'Delivered & Installed',
    items: [
      {
        key: 'rs-001',
        productId: 'rs-001',
        unitPrice: 0,
        unitMrp: 0,
        quantity: 1,
      },
    ],
    totalPaid: 0,
    paymentMethod: 'Store Quote / Direct',
    installSlot: 'Completed on 14 Dec 2026',
    address: '402, Sea Breeze Apartments, Bandra West, Mumbai — 400050',
  },
];

const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-1',
    country: 'India',
    fullName: 'Krishna M',
    mobile: '9848012345',
    pincode: '524004',
    flat: 'D.no :555, Basic Block, Rajivswagruha',
    area: 'Kothur',
    landmark: 'Near Apollo Hospital',
    city: 'Nellore',
    state: 'ANDHRA PRADESH',
    isDefault: true,
  },
  {
    id: 'addr-2',
    country: 'India',
    fullName: 'Aarav Mehta',
    mobile: '9820144512',
    pincode: '400050',
    flat: '402, Sea Breeze Apartments, 14th Road',
    area: 'Bandra West',
    landmark: 'Opposite Pali Hill',
    city: 'Mumbai',
    state: 'MAHARASHTRA',
  },
];

const DEFAULT_CARDS: SavedCard[] = [
  {
    id: 'card-1',
    network: 'VISA',
    last4: '8891',
    nickname: 'HDFC Millennia',
    expiryMonth: '08',
    expiryYear: '2029',
  },
];

const DEFAULT_USER: CustomerUser = {
  id: 'cust-1',
  name: 'Krishna M',
  email: 'krishna@ranastores.in',
  phone: '+91 98480 12345',
};

const STORAGE_KEY = 'rana-stores-state-v5';

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.products) && parsed.products.length > 0) {
          return parsed.products;
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_PRODUCTS;
  });

  const [user, setUser] = useState<CustomerUser | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if ('user' in parsed) return parsed.user;
      }
    } catch {
      // ignore
    }
    return DEFAULT_USER;
  });

  const [adminAuthed, setAdminAuthed] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.adminAuthed === 'boolean') return parsed.adminAuthed;
      }
    } catch {
      // ignore
    }
    return false;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.cart)) return parsed.cart;
      }
    } catch {
      // ignore
    }
    return DEFAULT_CART;
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.orders)) return parsed.orders;
      }
    } catch {
      // ignore
    }
    return DEFAULT_ORDERS;
  });

  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>(DEFAULT_ADDRESSES);
  const [savedCards, setSavedCards] = useState<SavedCard[]>(DEFAULT_CARDS);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(['rs-001', 'rs-018', 'rs-020']);

  const [authModalOpen, setAuthModalOpenState] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup'>('login');

  const [couponCode, setCouponCode] = useState<string>('');
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [pincode, setPincode] = useState<string>('524004');
  const [wishlist, setWishlist] = useState<string[]>(['rs-001', 'rs-018', 'rs-020']);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [buyNowItem, setBuyNowItem] = useState<CartItem | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ products, user, adminAuthed, cart, orders })
      );
    } catch {
      // ignore storage errors
    }
  }, [products, user, adminAuthed, cart, orders]);

  // Sync live catalog & orders from Vercel /api (PostgreSQL) when DATABASE_URL is configured
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !data.configured) return;

        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        } else {
          const seedRes = await fetch('/api/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ seed: INITIAL_PRODUCTS }),
          });
          if (seedRes.ok) {
            const seeded = await seedRes.json();
            if (active && Array.isArray(seeded.products) && seeded.products.length > 0) {
              setProducts(seeded.products);
            }
          }
        }
      } catch {
        // Fallback to localStorage / INITIAL_PRODUCTS when offline or running plain Vite dev
      }
    })();

    (async () => {
      try {
        const res = await fetch('/api/orders');
        if (!res.ok) return;
        const data = await res.json();
        if (active && data.configured && Array.isArray(data.orders) && data.orders.length > 0) {
          setOrders(data.orders);
        }
      } catch {
        // ignore
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const showToast = (text: string, productImage?: string) => {
    const id = Date.now();
    setToast({ id, text, productImage });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3200);
  };

  const setAuthModalOpen = (open: boolean, tab?: 'login' | 'signup') => {
    if (tab) setAuthModalTab(tab);
    setAuthModalOpenState(open);
  };

  const loginCustomer: StoreContextValue['loginCustomer'] = (emailOrPhone, password) => {
    if (!emailOrPhone.trim() || password.length < 4) {
      return { ok: false, error: 'Enter your email/mobile and password (min 4 characters).' };
    }
    const clean = emailOrPhone.trim();
    const isPhone = /^\+?\d[\d\s-]{8,}$/.test(clean);
    const nameGuess = isPhone
      ? 'Rana Customer'
      : clean.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    setUser({
      id: `cust-${Date.now()}`,
      name: nameGuess,
      email: isPhone ? 'customer@ranastores.in' : clean,
      phone: isPhone ? clean : '+91 98480 12345',
    });
    setAuthModalOpenState(false);
    showToast(`Welcome back, ${nameGuess}!`);
    return { ok: true };
  };

  const signupCustomer: StoreContextValue['signupCustomer'] = (data) => {
    if (!data.name.trim() || !data.email.trim() || data.password.length < 4) {
      return { ok: false, error: 'Please enter name, email/mobile, and a password (min 4 chars).' };
    }
    setUser({
      id: `cust-${Date.now()}`,
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim() || '+91 98480 12345',
    });
    setAuthModalOpenState(false);
    showToast(`Account created! Welcome to Rana Stores, ${data.name.trim()}.`);
    return { ok: true };
  };

  const logoutCustomer = () => {
    setUser(null);
    showToast('Signed out of your Rana Stores account.');
  };

  const updateCustomerProfile = (patch: Partial<CustomerUser>) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
    showToast('Profile updated.');
  };

  const loginAdmin: StoreContextValue['loginAdmin'] = (email, password) => {
    if (
      email.trim().toLowerCase() === 'admin@ranastores.in' &&
      password === 'admin123'
    ) {
      setAdminAuthed(true);
      showToast('Signed in to Rana Stores Admin Dashboard.');
      return { ok: true };
    }
    return { ok: false, error: 'Invalid admin credentials. Use admin@ranastores.in / admin123.' };
  };

  const logoutAdmin = () => {
    setAdminAuthed(false);
    showToast('Logged out of Admin Dashboard.');
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product }),
    }).catch(() => {});
    showToast(`Added "${product.title.slice(0, 40)}..." to store catalog.`, product.image);
  };

  const updateProduct = (product: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
    fetch('/api/products', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product }),
    }).catch(() => {});
    showToast(`Updated "${product.title.slice(0, 40)}..."`, product.image);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((c) => c.productId !== productId));
    setWishlist((prev) => prev.filter((id) => id !== productId));
    fetch(`/api/products?id=${encodeURIComponent(productId)}`, {
      method: 'DELETE',
    }).catch(() => {});
    showToast('Product deleted from catalog.');
  };

  const resetCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    fetch('/api/products?reset=true', { method: 'DELETE' })
      .then(() =>
        fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ seed: INITIAL_PRODUCTS }),
        })
      )
      .catch(() => {});
    showToast('Catalog reset to default Rana Stores inventory.');
  };

  const addSavedAddress = (addr: SavedAddress) => {
    setSavedAddresses((prev) => [addr, ...prev]);
    showToast('Delivery address saved.');
  };

  const removeSavedAddress = (id: string) => {
    setSavedAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const addSavedCard = (card: SavedCard) => {
    setSavedCards((prev) => [card, ...prev]);
    showToast(`Card ending in ${card.last4} saved.`);
  };

  const removeSavedCard = (id: string) => {
    setSavedCards((prev) => prev.filter((c) => c.id !== id));
  };

  const trackProductView = (productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  };

  const addToCart: StoreContextValue['addToCart'] = (product, opts) => {
    const variantLabel = opts?.variantLabel;
    const unitPrice = opts?.unitPrice ?? product.price;
    const unitMrp = opts?.unitMrp ?? product.mrp;
    const qty = opts?.quantity ?? 1;
    const key = variantLabel ? `${product.id}__${variantLabel}` : product.id;

    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.key === key || (item.productId === product.id && !variantLabel && !item.variantLabel)
      );
      if (existing) {
        return prev.map((item) =>
          item.key === existing.key ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { key, productId: product.id, variantLabel, unitPrice, unitMrp, quantity: qty }];
    });

    showToast(`Added "${product.title}" to Cart`, product.image);
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const applyCoupon = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      setCouponCode('');
      setCouponDiscount(0);
      return { valid: false, message: 'Enter a coupon code (try DIWALI10 or RANA500).' };
    }
    if (code === 'DIWALI10') {
      setCouponCode('DIWALI10');
      setCouponDiscount(1500);
      return { valid: true, message: 'DIWALI10 applied: Extra ₹1,500 off!' };
    }
    setCouponCode(code);
    setCouponDiscount(500);
    return { valid: true, message: `${code} applied: ₹500 festive bonus!` };
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const prod = products.find((p) => p.id === productId);
      if (prod) {
        showToast(exists ? `Removed from Saved Items` : `Saved "${prod.title}" to Wishlist`, prod.image);
      }
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 appliances at once.');
        return prev;
      }
      return [...prev, productId];
    });
  };

  const clearCompare = () => setCompareIds([]);

  const placeOrderRecord: StoreContextValue['placeOrderRecord'] = (order) => {
    const newOrder: OrderRecord = {
      ...order,
      id: `RS-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      date: '14 Dec 2026',
      status: 'Confirmed · Express Dispatch',
    };
    setOrders((prev) => [newOrder, ...prev]);
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ order: newOrder }),
    }).catch(() => {});
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: string) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, status }),
    }).catch(() => {});
    showToast(`Order #${orderId} marked as "${status}"`);
  };

  const totals = useMemo(() => {
    let totalItems = 0;
    let totalMrp = 0;
    let totalSale = 0;
    for (const item of cart) {
      totalItems += item.quantity;
      totalMrp += item.unitMrp * item.quantity;
      totalSale += item.unitPrice * item.quantity;
    }
    return {
      totalItems,
      totalMrp,
      totalSale,
      totalDiscount: Math.max(0, totalMrp - totalSale),
    };
  }, [cart]);

  const effectiveCoupon = totals.totalItems > 0 ? Math.min(couponDiscount, totals.totalSale) : 0;

  const getProductById = (id: string) =>
    products.find((p) => p.id === id || p.slug === id);

  return (
    <StoreContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetCatalog,
        user,
        authModalOpen,
        authModalTab,
        setAuthModalOpen,
        loginCustomer,
        signupCustomer,
        logoutCustomer,
        updateCustomerProfile,
        adminAuthed,
        loginAdmin,
        logoutAdmin,
        savedAddresses,
        addSavedAddress,
        removeSavedAddress,
        savedCards,
        addSavedCard,
        removeSavedCard,
        recentlyViewed,
        trackProductView,
        cart,
        totalItems: totals.totalItems,
        totalMrp: totals.totalMrp,
        totalSale: totals.totalSale,
        totalDiscount: totals.totalDiscount,
        couponCode,
        couponDiscount: effectiveCoupon,
        pincode,
        wishlist,
        compareIds,
        orders,
        buyNowItem,
        toast,
        wishlistOpen,
        compareOpen,
        setWishlistOpen,
        setCompareOpen,
        setPincode,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
        applyCoupon,
        toggleWishlist,
        toggleCompare,
        clearCompare,
        setBuyNowItem,
        placeOrderRecord,
        updateOrderStatus,
        dismissToast: () => setToast(null),
        getProductById,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export function getProductById(id: string): Product | undefined {
  return INITIAL_PRODUCTS.find((p) => p.id === id || p.slug === id);
}
