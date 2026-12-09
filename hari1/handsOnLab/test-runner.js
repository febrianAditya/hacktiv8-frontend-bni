/**
 * test-runner.js — Automated Unit Test Runner (Zero Dependency)
 * Sesi 1 · Hands-On Lab 1: Transformasi 15 Transaksi Sintetis BNIdirect Lite
 * Jalankan: node test-runner.js
 */

import { rawTransactions } from "./rawTransactions.js";
import * as transform from "./transform.js";

const ANSI = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  bold: "\x1b[1m",
};

let passedCount = 0;
let failedCount = 0;

function assertTest(description, testFn) {
  try {
    testFn();
    passedCount++;
    console.log(`  ${ANSI.green}✔ PASS:${ANSI.reset} ${description}`);
  } catch (err) {
    failedCount++;
    console.log(`  ${ANSI.red}✖ FAIL:${ANSI.reset} ${description} -> ${err.message}`);
  }
}

function normalizeSpace(str) {
  return String(str).replace(/\u00a0/g, " ").trim();
}

console.log(`${ANSI.bold}=================================================================${ANSI.reset}`);
console.log(`${ANSI.bold}AUTOMATED TEST RUNNER — SESI 1 · HANDS-ON LAB 1 (BNIDIRECT LITE)${ANSI.reset}`);
console.log(`${ANSI.bold}=================================================================\n${ANSI.reset}`);

// [SUITE 1: formatIDR & maskAccount]
console.log(`${ANSI.cyan}[SUITE 1: Format Rupiah & Masking Rekening (TODO 1–2)]${ANSI.reset}`);

assertTest("Test 1: formatIDR(45000) menghasilkan format Rupiah Indonesia 'Rp 45.000'", () => {
  const out = normalizeSpace(transform.formatIDR(45000));
  if (out !== "Rp 45.000") {
    throw new Error(`Diharapkan "Rp 45.000", diterima "${out}"`);
  }
});

assertTest("Test 2: formatIDR() menolak nilai non-integer (presisi finansial)", () => {
  let caught = null;
  try {
    transform.formatIDR(45000.75);
  } catch (err) {
    caught = err;
  }
  if (!caught || String(caught.message).includes("TODO")) {
    throw new Error(caught ? caught.message : "Seharusnya melempar TypeError untuk pecahan floating-point");
  }
});

assertTest("Test 3: maskAccount('110022338821') menghasilkan '****-8821'", () => {
  const masked = transform.maskAccount("110022338821");
  if (masked !== "****-8821") {
    throw new Error(`Diharapkan "****-8821", diterima "${masked}"`);
  }
});

assertTest("Test 4: maskAccount() menolak nomor rekening kosong atau < 4 digit", () => {
  let caught = null;
  try {
    transform.maskAccount("123");
  } catch (err) {
    caught = err;
  }
  if (!caught || String(caught.message).includes("TODO")) {
    throw new Error(caught ? caught.message : "Seharusnya melempar Error untuk nomor rekening < 4 digit");
  }
});

// [SUITE 2: getSuccessfulUiRows]
console.log(`\n${ANSI.cyan}[SUITE 2: Filter + Map + Null Safety & Immutability (TODO 3)]${ANSI.reset}`);

assertTest("Test 5: getSuccessfulUiRows() menyaring tepat 11 transaksi SUCCESS dari 15 data", () => {
  const rows = transform.getSuccessfulUiRows(rawTransactions);
  if (!Array.isArray(rows) || rows.length !== 11) {
    throw new Error(`Diharapkan 11 baris SUCCESS, diterima ${rows?.length}`);
  }
});

assertTest("Test 6: Normalisasi kanal huruf kapital & arah arus kas ('Uang Masuk'/'Uang Keluar')", () => {
  const rows = transform.getSuccessfulUiRows(rawTransactions);
  const tx1 = rows.find((r) => r.id === "TX-001");
  const tx2 = rows.find((r) => r.id === "TX-002");
  if (!tx1 || tx1.channel !== "QRIS" || tx1.direction !== "Uang Keluar") {
    throw new Error(`TX-001 tidak sesuai: ${JSON.stringify(tx1)}`);
  }
  if (!tx2 || tx2.channel !== "BI-FAST" || tx2.direction !== "Uang Masuk") {
    throw new Error(`TX-002 tidak sesuai: ${JSON.stringify(tx2)}`);
  }
});

assertTest("Test 7: Nullish (??) mempertahankan promo adminFee Rp 0 & fallback null menjadi 2500 / default teks", () => {
  const rows = transform.getSuccessfulUiRows(rawTransactions);
  const tx1 = rows.find((r) => r.id === "TX-001");
  const tx10 = rows.find((r) => r.id === "TX-010");
  if (!tx1 || tx1.adminFee !== 0) {
    throw new Error(`Promo adminFee Rp 0 pada TX-001 berubah menjadi ${tx1?.adminFee} (jangan pakai ||!)`);
  }
  if (tx1.note !== "Tanpa catatan") {
    throw new Error(`Fallback note null TX-001 salah: "${tx1.note}"`);
  }
  if (!tx10 || tx10.adminFee !== 2500 || tx10.merchantName !== "Merchant tidak tersedia") {
    throw new Error(`Fallback null TX-010 tidak sesuai: ${JSON.stringify(tx10)}`);
  }
});

assertTest("Test 8: Immutability — array rawTransactions asli tetap 15 item & casing 'qris' tidak berubah", () => {
  const snapshotBefore = JSON.stringify(rawTransactions);
  transform.getSuccessfulUiRows(rawTransactions);
  const snapshotAfter = JSON.stringify(rawTransactions);
  if (snapshotBefore !== snapshotAfter) {
    throw new Error("Array atau objek rawTransactions asli termutasi!");
  }
});

// [SUITE 3: summarizeByChannel]
console.log(`\n${ANSI.cyan}[SUITE 3: Agregasi Total per Kanal via .reduce() (TODO 4)]${ANSI.reset}`);

assertTest("Test 9: summarizeByChannel() menghitung total akurat QRIS, BI-FAST, dan VA (SUCCESS saja)", () => {
  const summary = transform.summarizeByChannel(rawTransactions);
  if (summary.QRIS !== 1450000 || summary["BI-FAST"] !== 8800000 || summary.VA !== 5050000) {
    throw new Error(
      `Diharapkan { QRIS: 1450000, 'BI-FAST': 8800000, VA: 5050000 }, diterima ${JSON.stringify(summary)}`
    );
  }
});

assertTest("Test 10: summarizeByChannel([]) aman mengembalikan objek kosong {} saat array kosong", () => {
  const summary = transform.summarizeByChannel([]);
  if (!summary || typeof summary !== "object" || Object.keys(summary).length !== 0) {
    throw new Error(`Diharapkan {}, diterima ${JSON.stringify(summary)}`);
  }
});

// [SUITE 4: buildCashflowReport]
console.log(`\n${ANSI.cyan}[SUITE 4: Laporan Arus Kas Lengkap (TODO 5)]${ANSI.reset}`);

assertTest("Test 11: buildCashflowReport() menghitung inflow (11.450.000), outflow (3.850.000) & net (7.600.000)", () => {
  const report = transform.buildCashflowReport(rawTransactions);
  if (report.inflow !== 11450000 || report.outflow !== 3850000 || report.netAmount !== 7600000) {
    throw new Error(
      `Ringkasan kas salah: inflow=${report.inflow}, outflow=${report.outflow}, net=${report.netAmount}`
    );
  }
  const formattedNet = normalizeSpace(report.formattedNetCashflow);
  if (formattedNet !== "Rp 7.600.000") {
    throw new Error(`formattedNetCashflow diharapkan "Rp 7.600.000", diterima "${formattedNet}"`);
  }
});

assertTest("Test 12: buildCashflowReport() mendeteksi keberadaan transaksi FAILED via .some()", () => {
  const report = transform.buildCashflowReport(rawTransactions);
  if (report.hasFailedTransactions !== true) {
    throw new Error("Seharusnya hasFailedTransactions === true karena TX-004 & TX-012 FAILED");
  }
  const cleanOnly = rawTransactions.filter((tx) => tx.status === "SUCCESS");
  const cleanReport = transform.buildCashflowReport(cleanOnly);
  if (cleanReport.hasFailedTransactions !== false) {
    throw new Error("Seharusnya hasFailedTransactions === false jika semua transaksi SUCCESS");
  }
});

// Ringkasan Akhir
const total = passedCount + failedCount;
const pct = Math.round((passedCount / total) * 100);

console.log(`\n${ANSI.bold}=================================================================${ANSI.reset}`);
console.log(`HASIL PENGUJIAN: ${passedCount}/${total} Lulus (${pct}%)`);
if (failedCount === 0) {
  console.log(`${ANSI.green}${ANSI.bold}✔ SEMPURNA: 100% Kriteria Penerimaan Lab 1 Terpenuhi!${ANSI.reset}`);
} else {
  console.log(`${ANSI.yellow}⚠ TERTUNDA: ${failedCount} tes masih gagal — cek pesan FAIL di atas & selesaikan TODO di transform.js.${ANSI.reset}`);
}
console.log(`${ANSI.bold}=================================================================\n${ANSI.reset}`);

process.exit(failedCount === 0 ? 0 : 1);
