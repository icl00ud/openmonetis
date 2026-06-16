import { and, gte, lt, sql } from "drizzle-orm";
import { transactions } from "@/db/schema";
import { addMonthsToPeriod } from "@/shared/utils/period";

export type ExpenseBasis = "purchase_date" | "invoice";

/** Primeiro dia (YYYY-MM-DD) do mês seguinte ao período informado. */
export const firstDayOfNextMonth = (period: string) =>
	`${addMonthsToPeriod(period, 1)}-01`;

/**
 * Predicado "pertence ao intervalo de meses [startPeriod, endPeriod]".
 * - invoice: compara transactions.period (texto YYYY-MM, indexado).
 * - purchase_date: range sargável em transactions.purchaseDate
 *   (usa o índice lancamentos_user_id_purchase_date_idx).
 * endPeriod default = startPeriod (mês único).
 */
export const monthScopeFilter = (
	basis: ExpenseBasis,
	startPeriod: string,
	endPeriod: string = startPeriod,
) => {
	if (basis === "invoice") {
		return and(
			gte(transactions.period, startPeriod),
			sql`${transactions.period} <= ${endPeriod}`,
		);
	}
	const start = `${startPeriod}-01`;
	const endExclusive = firstDayOfNextMonth(endPeriod);
	return and(
		gte(transactions.purchaseDate, sql`${start}::date`),
		lt(transactions.purchaseDate, sql`${endExclusive}::date`),
	);
};

/**
 * Expressão de mês para SELECT/GROUP BY/ORDER BY (texto YYYY-MM).
 * - invoice: transactions.period
 * - purchase_date: to_char(transactions.purchaseDate, 'YYYY-MM')
 */
export const monthGroupExpr = (basis: ExpenseBasis) =>
	basis === "invoice"
		? sql<string>`${transactions.period}`
		: sql<string>`to_char(${transactions.purchaseDate}, 'YYYY-MM')`;
