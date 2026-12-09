# Hands-On Lab 1 (Starter) — Transformasi 15 Transaksi Sintetis BNIdirect Lite

> **Kredit Materi**  
> *Repository* ini merupakan salinan (*mirror/clone*) resmi untuk keperluan latihan peserta.  
> * **Pembuat Asli (Original Author):** [Wendy] ([@withered-flowers](https://github.com/withered-flowers))  
> *Seluruh hak cipta dan struktur materi asli tetap menjadi milik pembuat asli.*

---

## Misi Peserta (60 Menit)
Buka `transform.js` dan selesaikan **TODO 1** hingga **TODO 5** secara bertahap:

1. **TODO 1 (`formatIDR`):** Format bilangan bulat Rupiah memakai `Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })` + validasi `Number.isSafeInteger()`.
2. **TODO 2 (`maskAccount`):** Ubah nomor rekening menjadi format `****-XXXX` (4 digit terakhir) dengan *guard clause* minimal 4 karakter.
3. **TODO 3 (`getSuccessfulUiRows`):** Saring hanya transaksi `"SUCCESS"` (`.filter()`), ubah menjadi objek ViewModel UI (`.map()`), amankan field opsional dengan `?.` & `??` (biaya promo `0` wajib tetap `0`, sedangkan `null` memakai default `2500`), **tanpa memutasi array input**.
4. **TODO 4 (`summarizeByChannel`):** Akumulasi total nominal transaksi `"SUCCESS"` per kanal (`QRIS`, `BI-FAST`, `VA`) memakai `.reduce()`.
5. **TODO 5 (`buildCashflowReport`):** Hitung `inflow`, `outflow`, `netAmount`, `formattedNetCashflow`, `byChannel`, `uiRows`, dan `hasFailedTransactions` (`.some()`).

## Perintah Menjalankan & Menguji
```bash
# 1. Lihat contoh 3 baris data mentah & pratinjau CLI
node index.js

# 2. Jalankan Automated Test Runner (target: 12/12 Passed 100%)
node test-runner.js
# atau:
npm test
```

## Checklist Pengerjaan
- [ ] `TODO 1`: `formatIDR()` lulus Suite 1 (Test 1–2)
- [ ] `TODO 2`: `maskAccount()` lulus Suite 1 (Test 3–4)
- [ ] `TODO 3`: `getSuccessfulUiRows()` lulus Suite 2 (Test 5–8) termasuk uji *immutability* & promo Rp 0
- [ ] `TODO 4`: `summarizeByChannel()` lulus Suite 3 (Test 9–10)
- [ ] `TODO 5`: `buildCashflowReport()` lulus Suite 4 (Test 11–12)
