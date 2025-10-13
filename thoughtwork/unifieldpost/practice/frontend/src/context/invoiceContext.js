import { children, createContext, useContext } from "react";


const InvoiceContext = createContext({ invoices: [], setInvoices: () => { } });

export const InvoiceProvider = ({ children }) => {
  const [invoices, setInvoices] = useState(null);

  return (
    <InvoiceContext.Provider value={{ invoices, setInvoices }}>
      {children}
    </InvoiceContext.Provider>
  )
}

export const useInvoice = () => useContext(InvoiceContext);
