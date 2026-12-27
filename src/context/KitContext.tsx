import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ACCENT_COLORS, type Industry, type PackageId, type ProductId } from '../data/catalog';
import {
  clearPersistedCart,
  loadPersistedKit,
  persistKit,
  sanitizeBusinessName,
  validateLogoFile,
  type KitState,
} from '../lib/kit';

interface KitContextValue {
  kit: KitState;
  logoError: string | null;
  quoteOpen: boolean;
  setQuoteOpen: (open: boolean) => void;
  setBusinessName: (value: string) => void;
  setIndustry: (value: Industry | '') => void;
  setWebsite: (value: string) => void;
  setAccentColor: (value: string) => void;
  setNotes: (value: string) => void;
  selectPackage: (id: PackageId) => void;
  addProduct: (id: ProductId) => void;
  setQuantity: (id: ProductId, quantity: number) => void;
  uploadLogo: (file: File | null) => Promise<void>;
  clearLogo: () => void;
  clearCart: () => void;
}

const KitContext = createContext<KitContextValue | null>(null);

export function KitProvider({ children }: { children: ReactNode }) {
  const [kit, setKit] = useState<KitState>(() => loadPersistedKit());
  const [logoError, setLogoError] = useState<string | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const logoUrlRef = useRef<string | null>(null);

  const revokeLogo = useCallback(() => {
    if (logoUrlRef.current) {
      URL.revokeObjectURL(logoUrlRef.current);
      logoUrlRef.current = null;
    }
  }, []);

  useEffect(() => () => revokeLogo(), [revokeLogo]);

  useEffect(() => {
    persistKit(kit);
  }, [kit]);

  const setBusinessName = useCallback((value: string) => {
    setKit((prev) => ({ ...prev, businessName: sanitizeBusinessName(value) }));
  }, []);

  const setIndustry = useCallback((value: Industry | '') => {
    setKit((prev) => ({ ...prev, industry: value }));
  }, []);

  const setWebsite = useCallback((value: string) => {
    setKit((prev) => ({ ...prev, website: value.slice(0, 200) }));
  }, []);

  const setAccentColor = useCallback((value: string) => {
    const allowed = ACCENT_COLORS.some((color) => color.value === value);
    if (!allowed) return;
    setKit((prev) => ({ ...prev, accentColor: value }));
  }, []);

  const setNotes = useCallback((value: string) => {
    setKit((prev) => ({ ...prev, notes: value.slice(0, 800) }));
  }, []);

  const selectPackage = useCallback((id: PackageId) => {
    setKit((prev) => ({ ...prev, selectedPackage: id }));
  }, []);

  const addProduct = useCallback((id: ProductId) => {
    setKit((prev) => ({
      ...prev,
      quantities: { ...prev.quantities, [id]: Math.min(50, prev.quantities[id] + 1) },
    }));
  }, []);

  const setQuantity = useCallback((id: ProductId, quantity: number) => {
    const next = Math.max(0, Math.min(50, Math.floor(quantity)));
    setKit((prev) => ({
      ...prev,
      quantities: { ...prev.quantities, [id]: next },
    }));
  }, []);

  const clearLogo = useCallback(() => {
    revokeLogo();
    setLogoError(null);
    setKit((prev) => ({ ...prev, logoUrl: null, logoName: null }));
  }, [revokeLogo]);

  const clearCart = useCallback(() => {
    setKit((prev) => clearPersistedCart(prev));
  }, []);

  const uploadLogo = useCallback(
    async (file: File | null) => {
      if (!file) return;
      const error = await validateLogoFile(file);
      if (error) {
        setLogoError(error);
        return;
      }
      revokeLogo();
      const url = URL.createObjectURL(file);
      logoUrlRef.current = url;
      setLogoError(null);
      setKit((prev) => ({ ...prev, logoUrl: url, logoName: file.name }));
    },
    [revokeLogo],
  );

  const value = useMemo(
    () => ({
      kit,
      logoError,
      quoteOpen,
      setQuoteOpen,
      setBusinessName,
      setIndustry,
      setWebsite,
      setAccentColor,
      setNotes,
      selectPackage,
      addProduct,
      setQuantity,
      uploadLogo,
      clearLogo,
      clearCart,
    }),
    [
      kit,
      logoError,
      quoteOpen,
      setBusinessName,
      setIndustry,
      setWebsite,
      setAccentColor,
      setNotes,
      selectPackage,
      addProduct,
      setQuantity,
      uploadLogo,
      clearLogo,
      clearCart,
    ],
  );

  return <KitContext.Provider value={value}>{children}</KitContext.Provider>;
}

export function useKit() {
  const context = useContext(KitContext);
  if (!context) {
    throw new Error('useKit must be used within KitProvider');
  }
  return context;
}
