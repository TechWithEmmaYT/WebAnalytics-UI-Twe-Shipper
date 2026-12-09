"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SettingsLayout } from "@/components/settings/settings-shell";
import { billingContact, billingInvoices } from "@/lib/data/billing";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function InvoicesSettings() {
  const [downloaded, setDownloaded] = useState<string | null>(null);
  const paidTotal = billingInvoices
    .filter((invoice) => invoice.status === "Paid")
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  return (
    <SettingsLayout>
      <div>
        <Link href={routes.billing} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "-ml-2.5")}>
          <ArrowLeft /> Billing
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Invoices</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Sent to {billingContact.email}.{" "}
          <span className="tabular-nums">{currency.format(paidTotal)}</span> paid in the last 6 months.
        </p>
      </div>

      <Card className="gap-0 overflow-hidden p-0">
        <Table className="min-w-[560px]">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="pr-5 text-right">
                <span className="sr-only">Download</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {billingInvoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="pl-5">
                  <p className="font-medium">{invoice.date}</p>
                  <p className="font-mono text-[11px] text-muted-foreground">{invoice.id}</p>
                </TableCell>
                <TableCell className="text-muted-foreground">{invoice.description}</TableCell>
                <TableCell>
                  {invoice.status === "Paid" ? (
                    <Badge variant="success">
                      <Check /> Paid
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Refunded</Badge>
                  )}
                </TableCell>
                <TableCell
                  className={cn(
                    "text-right font-medium",
                    invoice.status === "Refunded" && "text-muted-foreground line-through",
                  )}
                >
                  {currency.format(invoice.amount)}
                </TableCell>
                <TableCell className="pr-5 text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Download invoice ${invoice.id}`}
                    onClick={() => setDownloaded(invoice.id)}
                  >
                    {downloaded === invoice.id ? <Check /> : <Download />}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </SettingsLayout>
  );
}
