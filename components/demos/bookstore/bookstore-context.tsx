"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { BookItem } from "@/lib/data/bookstore";

export interface BagEntry {
  readonly book: BookItem;
  readonly quantity: number;
}

interface BookstoreContextValue {
  readonly bag: readonly BagEntry[];
  readonly totalCount: number;
  readonly totalInr: number;
  readonly isBagOpen: boolean;
  readonly isSearchOpen: boolean;
  readonly addToBag: (book: BookItem) => void;
  readonly removeFromBag: (bookId: string) => void;
  readonly clearBag: () => void;
  readonly setIsBagOpen: (open: boolean) => void;
  readonly setIsSearchOpen: (open: boolean) => void;
}

const BookstoreContext = createContext<BookstoreContextValue | null>(null);

export function BookstoreProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  const [bag, setBag] = useState<readonly BagEntry[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  function addToBag(book: BookItem) {
    setBag((prev) => {
      const existing = prev.find((entry) => entry.book.id === book.id);
      if (existing) {
        return prev.map((entry) =>
          entry.book.id === book.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { book, quantity: 1 }];
    });
  }

  function removeFromBag(bookId: string) {
    setBag((prev) => prev.filter((entry) => entry.book.id !== bookId));
  }

  function clearBag() {
    setBag([]);
  }

  const totalCount = bag.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalInr = bag.reduce(
    (sum, entry) => sum + entry.book.priceInr * entry.quantity,
    0
  );

  return (
    <BookstoreContext.Provider
      value={{
        bag,
        totalCount,
        totalInr,
        isBagOpen,
        isSearchOpen,
        addToBag,
        removeFromBag,
        clearBag,
        setIsBagOpen,
        setIsSearchOpen,
      }}
    >
      {children}
    </BookstoreContext.Provider>
  );
}

export function useBookstore(): BookstoreContextValue {
  const ctx = useContext(BookstoreContext);
  if (!ctx) {
    throw new Error("useBookstore must be used within a BookstoreProvider");
  }
  return ctx;
}
