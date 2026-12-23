# Isi metadata PDF compro atas nama PT Madafa.  Pakai: python3 scripts/metadata.py
import glob, pypdf
for f in glob.glob(__file__.rsplit('/scripts/', 1)[0] + '/cetak/*.pdf'):
    w = pypdf.PdfWriter(clone_from=f)
    w.add_metadata({'/Title': 'PT Madafa Alam Sejahtera - Company Profile', '/Author': 'PT Madafa Alam Sejahtera',
                    '/Subject': 'Company Profile', '/Creator': 'PT Madafa Alam Sejahtera'})
    w.compress_identical_objects(); w.write(f); print('OK', f)
