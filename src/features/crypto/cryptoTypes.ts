export interface Crypto {
  uuid: string;
  symbol: string;
  name: string;
  price: string;
  iconUrl: string;
}

export interface CryptoState {
  data: Crypto[];
  loading: boolean;
  error: string | null;
  search: string;
  sortBy: "name" | "price" | null;
}
