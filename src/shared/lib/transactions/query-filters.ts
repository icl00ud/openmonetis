import { eq } from "drizzle-orm";
import { transactions } from "@/db/schema";

/**
 * Predicado para queries de TOTAIS (despesas, receitas, relatórios, orçamentos,
 * categorias, insights). Exclui lançamentos marcados como `excludeFromTotals`.
 *
 * NÃO usar em queries de SALDO: lançamentos excluídos dos totais ainda afetam o
 * saldo da conta/cartão (ex.: ajuste de saldo).
 */
export const onlyCountedInTotals = () =>
	eq(transactions.excludeFromTotals, false);
