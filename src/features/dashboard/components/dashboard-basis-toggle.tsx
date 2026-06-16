"use client";

import { RiInformationLine } from "@remixicon/react";
import { useTransition } from "react";
import type { ExpenseBasis } from "@/features/dashboard/lib/month-basis";
import { setExpenseBasis } from "@/features/dashboard/widget-registry/widget-actions";
import { Button } from "@/shared/components/ui/button";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/shared/components/ui/popover";
import { cn } from "@/shared/utils/ui";

const OPTIONS: { value: ExpenseBasis; label: string }[] = [
	{ value: "purchase_date", label: "Por data da compra" },
	{ value: "invoice", label: "Por fatura" },
];

export function DashboardBasisToggle({ basis }: { basis: ExpenseBasis }) {
	const [pending, startTransition] = useTransition();

	const change = (value: ExpenseBasis) => {
		if (value === basis || pending) {
			return;
		}
		startTransition(async () => {
			await setExpenseBasis(value);
		});
	};

	return (
		<div className="inline-flex items-center gap-1">
			<div
				className="inline-flex rounded-md border p-0.5"
				role="group"
				aria-label="Base de cálculo do dashboard"
			>
				{OPTIONS.map((option) => (
					<Button
						key={option.value}
						type="button"
						variant="ghost"
						size="sm"
						disabled={pending}
						onClick={() => change(option.value)}
						className={cn(
							"h-7 px-3 text-xs",
							option.value === basis && "bg-muted font-medium",
						)}
					>
						{option.label}
					</Button>
				))}
			</div>
			<Popover>
				<PopoverTrigger asChild>
					<Button
						type="button"
						variant="ghost"
						size="icon"
						className="size-7 text-muted-foreground"
						aria-label="O que significa cada base de cálculo?"
					>
						<RiInformationLine className="size-4" />
					</Button>
				</PopoverTrigger>
				<PopoverContent align="end" className="w-80 text-sm">
					<p className="mb-2 font-medium">Como os gastos são contados no mês</p>
					<ul className="space-y-2 text-muted-foreground">
						<li>
							<span className="font-medium text-foreground">
								Por data da compra:
							</span>{" "}
							cada gasto conta no mês em que você comprou — inclusive cartão.
							Mostra o quanto você realmente gastou naquele mês.
						</li>
						<li>
							<span className="font-medium text-foreground">Por fatura:</span>{" "}
							gastos de cartão contam no mês em que caem na fatura (não no da
							compra). Útil para planejar o que vai pagar no mês.
						</li>
					</ul>
					<p className="mt-2 text-xs text-muted-foreground">
						Contas a pagar, faturas, saldo e metas seguem sempre por fatura.
					</p>
				</PopoverContent>
			</Popover>
		</div>
	);
}
