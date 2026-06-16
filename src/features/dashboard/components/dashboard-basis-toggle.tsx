"use client";

import { useTransition } from "react";
import type { ExpenseBasis } from "@/features/dashboard/lib/month-basis";
import { setExpenseBasis } from "@/features/dashboard/widget-registry/widget-actions";
import { Button } from "@/shared/components/ui/button";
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
	);
}
