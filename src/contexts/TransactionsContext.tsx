import { ReactNode, createContext, useEffect, useState } from "react";
import { api } from "../lib/axios";

interface Transaction {
    id: number;
    description: string;
    type: "income"|"outcome";
    category: string;
    price: number;
    createdAt: string;
}

interface TransactionsContextType {
    transactions: Transaction[];
    getTransactions: (query ?: string) => Promise<void>
}

interface TransactionsProviderProps {
    children: ReactNode;
}

export const TransactionsContext = createContext({} as TransactionsContextType);

export function TransactionsProvider({ children }: TransactionsProviderProps) {

    const [transactions, setTransactions] = useState<Transaction[]>([]);

    async function getTransactions(query?: string) {
        const response = await api.get('/transactions', {
            params: {
                q: query
            }
        });        
        setTransactions(response.data);
    }

    useEffect(() => {
        getTransactions();
    }, []);

    return (
        <TransactionsContext.Provider value={
            {
                transactions,
                getTransactions
            }
        }>
            {children}
        </TransactionsContext.Provider>
    );
}