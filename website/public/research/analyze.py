import csv, statistics as s
from pathlib import Path
p=Path(__file__).parent
rows=list(csv.DictReader((p/'benchmark_results.csv').open()))
with (p/'benchmark_summary.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['algorithm','sign_median_round_mean_us','verify_median_round_mean_us','signature_mean_bytes','valid_verifications','sign_ops','verify_ops','extra_signature_GB_per_million_vs_ecdsa'])
 for alg in ['RSA-2048','ECDSA-P256','ML-DSA-44','ML-DSA-65']:
  r=[x for x in rows if x['algorithm']==alg]; n=sum(int(x['n']) for x in r); b=s.mean(float(x['mean_signature_bytes']) for x in r);v=[alg,s.median(float(x['sign_us']) for x in r),s.median(float(x['verify_us']) for x in r),round(b,3),sum(int(x['valid_passes']) for x in r),n,n,round((b-70.98633333333333)/1000,4)];w.writerow(v);print(v)
with (p/'liquidity_stress.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['withdrawal_pct','borrowing_capacity_bn','sale_discount_pct','outflow_bn','cash_used_bn','borrowing_bn','book_assets_sold_bn','realized_loss_bn','remaining_gap_bn'])
 for out in [5,10,15,20,25,30,40,50,60]:
  for cap in [0,15]:
   for discount in [.05,.15,.30]:
    cash=min(15,out);borrow=min(cap,out-cash);book=min(20,(out-cash-borrow)/(1-discount));loss=book*discount;gap=max(0,out-cash-borrow-book*(1-discount));w.writerow([out,cap,int(discount*100),out,cash,borrow,round(book,3),round(loss,3),round(gap,3)])
# Public pre-event baseline; billions USD, H8 Table 2 seasonally adjusted
with (p/'deposit_baseline.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['week_ending','deposits_bn','weekly_change_bn','weekly_change_pct']);prev=None
 for d,v in [('2026-10-28',19804.9),('2026-11-04',19862.8),('2026-11-11',19825.2),('2026-11-18',19918.5)]:
  w.writerow([d,v,round(v-prev,2) if prev is not None else '',round((v/prev-1)*100,4) if prev is not None else '']);prev=v
