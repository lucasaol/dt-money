import { Header } from "../../components/Header";
import { Summary } from "../../components/Summary";
import { SearchForm } from "./components/SearchForm";
import { PriceHighlight, TransactionsContainer, TransactionsTable } from "./styles";

export function Transactions() {
    return (
        <div>
            <Header />
            <Summary />

            <TransactionsContainer>
                <SearchForm />
                <TransactionsTable>
                    <tbody>
                        <tr>
                            <td width="50%">Desenvolvimento de Site</td>
                            <td>
                                <PriceHighlight variant="income">
                                    R$ 12.000,00
                                </PriceHighlight>
                            </td>
                            <td>Venda</td>
                            <td>24/05/2024</td>
                        </tr>
                        <tr>
                            <td width="50%">Desenvolvimento de Site</td>
                            <td>
                                <PriceHighlight variant="income">
                                    R$ 12.000,00
                                </PriceHighlight>
                            </td>
                            <td>Venda</td>
                            <td>24/05/2024</td>
                        </tr>
                        <tr>
                            <td width="50%">Almoço</td>
                            <td>
                                <PriceHighlight variant="outcome">
                                    R$ 50,00
                                </PriceHighlight>
                            </td>
                            <td>Alimentação</td>
                            <td>24/05/2024</td>
                        </tr>
                        
                    </tbody>
                </TransactionsTable>
            </TransactionsContainer>
            
        </div>
    );
}