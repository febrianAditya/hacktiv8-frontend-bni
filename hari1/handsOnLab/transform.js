/**
 * transform.js (STARTER) — Mesin Transformasi Data UI BNIdirect Lite
 * Selesaikan TODO 1 s.d. TODO 5 di bawah menggunakan fungsi murni ES6+ (immutable).
 */

/**
 * TODO 1: Memformat nominal integer Rupiah ke format mata uang Indonesia (id-ID).
 * Aturan:
 *   - Guard clause: lempar TypeError jika `amount` bukan integer aman (`!Number.isSafeInteger(amount)`).
 *   - Gunakan `new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })`.
 *   - Contoh: formatIDR(45000) -> "Rp 45.000" (tergantung spasi NBSP dari Intl).
 *
 * @param {number} amount - Nominal Rupiah (integer)
 * @returns {string}
 */
export const formatIDR = (amount) => {
  // Trainee TODO 1: Hapus baris throw di bawah dan tulis implementasi Anda
  throw new Error("TODO 1: formatIDR belum diimplementasikan");
};

/**
 * TODO 2: Melakukan masking nomor rekening ke format "****-XXXX" (4 digit terakhir).
 * Aturan:
 *   - Guard clause: jika `accountNumber` kosong atau panjangnya < 4 karakter (setelah trim), lempar Error.
 *   - Contoh: maskAccount("110022338821") -> "****-8821"
 *
 * @param {string} accountNumber - Nomor rekening sintetis
 * @returns {string}
 */
export const maskAccount = (accountNumber) => {
  // Trainee TODO 2: Hapus baris throw di bawah dan tulis implementasi Anda
  throw new Error("TODO 2: maskAccount belum diimplementasikan");
};

/**
 * TODO 3: Menyaring transaksi SUCCESS dan memetakannya menjadi baris UI siap tampil.
 * Aturan:
 *   - Guard clause: jika `!Array.isArray(list)` lempar TypeError.
 *   - JANGAN memutasi array `list` maupun objek di dalamnya!
 *   - Saring hanya item dengan `tx.status === "SUCCESS"` (pakai `.filter()`).
 *   - Petakan (pakai `.map()`) menjadi objek:
 *     {
 *       id: tx.id,
 *       channel: tx.channel.trim().toUpperCase(),
 *       direction: tx.type === "IN" ? "Uang Masuk" : "Uang Keluar",
 *       amount: tx.amount,
 *       formattedAmount: formatIDR(tx.amount),
 *       adminFee: tx.adminFee ?? 2500,        // PENTING: 0 harus tetap 0!
 *       maskedAccount: maskAccount(tx.accountNumber),
 *       merchantName: tx.merchant?.name ?? "Merchant tidak tersedia",
 *       note: tx.note ?? "Tanpa catatan",
 *     }
 *
 * @param {Array<object>} list - Daftar transaksi mentah
 * @returns {Array<object>}
 */
export const getSuccessfulUiRows = (list) => {
  // Trainee TODO 3: Implementasikan filter() + map() secara immutable
  throw new Error("TODO 3: getSuccessfulUiRows belum diimplementasikan");
};

/**
 * TODO 4: Menghitung total nominal transaksi SUCCESS per kanal memakai `.reduce()`.
 * Aturan:
 *   - Guard clause: jika `!Array.isArray(list)` lempar TypeError.
 *   - Hanya hitung transaksi dengan `tx.status === "SUCCESS"`.
 *   - Normalisasi nama kanal dengan `.trim().toUpperCase()` ("QRIS", "BI-FAST", "VA").
 *   - Kembalikan objek ringkasan, mis: { QRIS: 1450000, "BI-FAST": 8800000, VA: 5050000 }.
 *
 * @param {Array<object>} list - Daftar transaksi mentah
 * @returns {Record<string, number>}
 */
export const summarizeByChannel = (list) => {
  // Trainee TODO 4: Implementasikan filter() + reduce() dengan initial value {}
  throw new Error("TODO 4: summarizeByChannel belum diimplementasikan");
};

/**
 * TODO 5: Menyusun laporan arus kas lengkap untuk kartu Dashboard BNIdirect Lite.
 * Aturan:
 *   - Panggil `getSuccessfulUiRows(list)` dan `summarizeByChannel(list)`.
 *   - Hitung `inflow` (total amount transaksi SUCCESS bertipe "IN") dan
 *     `outflow` (total amount transaksi SUCCESS bertipe "OUT") memakai `.reduce()`.
 *   - Hitung `netAmount = inflow - outflow` dan `formattedNetCashflow = formatIDR(netAmount)`.
 *   - Hitung `hasFailedTransactions` (boolean) memakai `.some(tx => tx.status === "FAILED")`.
 *   - Kembalikan objek:
 *     { uiRows, byChannel, inflow, outflow, netAmount, formattedNetCashflow, hasFailedTransactions }
 *
 * @param {Array<object>} list - Daftar transaksi mentah
 * @returns {object}
 */
export const buildCashflowReport = (list) => {
  // Trainee TODO 5: Susun laporan arus kas terpadu
  throw new Error("TODO 5: buildCashflowReport belum diimplementasikan");
};