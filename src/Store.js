import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

export const useLedgerStore = create((set) => ({
  transactions: [],
  addTransactions: (transaction) => {
    set((state) => ({
      transactions: [
        {
          ...transaction,
          date: Date.now(),
          id: uuidv4(),
        },
        ...state.transactions,
      ],
    }));
  },
  deleteTransactions: (id) => {
    set((state) => ({
      transactions: state.transactions.filter((data) => data.id !== id),
    }));
  },
}));
