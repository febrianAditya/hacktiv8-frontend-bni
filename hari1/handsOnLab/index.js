/**
 * index.js — Entry Point CLI Pratinjau Hands-On Lab 1 (BNIdirect Lite)
 */

import { rawTransactions } from "./rawTransactions.js";
import { buildCashflowReport, formatIDR } from "./transform.js";

console.log("=== BNIDIRECT LITE · LAB 1: TRANSFORMASI DATA UI ===\n");
console.log(`Total transaksi mentah diterima: ${rawTransactions.length} baris`);
console.log("Contoh 3 baris data mentah:");
console.table(
  rawTransactions.slice(0, 3).map(({ id, channel, status, amount, adminFee, note }) => ({
    id,
    channel,
    status,
    amount,
    adminFee,
    note,
  }))
);

try {
  const report = buildCashflowReport(rawTransactions);
  console.log(`\nTransaksi SUCCESS siap tampil UI (${report.uiRows.length} baris):`);
  console.table(
    report.uiRows.map(({ id, channel, direction, formattedAmount, maskedAccount, adminFee, note }) => ({
      id,
      channel,
      direction,
      formattedAmount,
      maskedAccount,
      adminFee,
      note,
    }))
  );

  console.log("Total Nominal per Kanal (SUCCESS):");
  console.table(
    Object.entries(report.byChannel).map(([channel, total]) => ({
      channel,
      total,
      formattedTotal: formatIDR(total),
    }))
  );

  console.log("Ringkasan Arus Kas:");
  console.log(`  Uang Masuk  (Inflow)  : ${formatIDR(report.inflow)}`);
  console.log(`  Uang Keluar (Outflow) : ${formatIDR(report.outflow)}`);
  console.log(`  Arus Kas Bersih (Net) : ${report.formattedNetCashflow}`);
  console.log(`  Ada Transaksi Gagal?  : ${report.hasFailedTransactions ? "YA (tampilkan banner)" : "TIDAK"}`);
} catch (err) {
  console.log("\n[BELUM LENGKAP]:", err.message);
  console.log("Tips: Buka transform.js, selesaikan TODO 1 s.d. TODO 5, lalu jalankan `node test-runner.js`.");
}
