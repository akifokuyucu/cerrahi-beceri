// Kaynak listesi (içerik taslaklarının "Kaynaklar" bölümlerinden aynen). Sayfalar kimlikle anar.
export interface Kaynak { ad: string; url?: string }

export const KAYNAKLAR: Record<string, Kaynak> = {
  'nice-ng125': { ad: 'NICE NG125, Surgical site infections: prevention and treatment', url: 'https://www.nice.org.uk/guidance/ng125/chapter/Recommendations' },
  'medtronic-igne': { ad: 'Medtronic, Needles technical sheet (iğne parçaları)', url: 'https://www.medtronic.com/content/dam/medtronic-wide/public/western-europe/products/wound-closure/needles-tech-sheet.pdf' },
  'ethicon-katalog': { ad: 'Ethicon Wound Closure Catalog 2024', url: 'https://www.henryschein.com/assets/Medical/Ethicon%20Wound%20Closure%20Catalog-2024.pdf' },
  'corza': { ad: 'Corza, iğne eşdeğerlik tablosu', url: 'https://corza.com/wp-content/uploads/2023/01/COR-028-R12-SharpointPLUS_Catalog-0123_DIGITAL.pdf' },
  'usask': { ad: 'USask, Suture size', url: 'https://wcvm.usask.ca/vsac205/Lab4/suture-size.php' },
  'bbraun': { ad: 'B. Braun, sütür sözlüğü', url: 'https://cloud-bbraun-com.dispatcher.dev.cw.bbraun.com/en/products-and-solutions/therapies/sutures-and-surgical-specialties/knotting-expert-club/glossary/p.html' },
  'wet-to-moist': { ad: 'Clinical Procedures for Safer Patient Care, Wet-to-moist dressing, irrigation and packing', url: 'https://pressbooks.bccampus.ca/clinicalproceduresforsaferpatientcaretrubscn/chapter/4-6-advanced-wound-care-wet-to-moist-dressing-and-wound-irrigation-and-packing/' },
  'wounds-canada': { ad: 'Wounds Canada, Depth Matters: packing hard-to-heal wounds (2024)', url: 'https://www.woundscanada.ca/docman/public/wound-care-canada-magazine/2024-vol-22-no-2/3435-wcc-winter-2024-v22-n2-pg16-26-depth-matters-a-step-by-step-guide-to-packing-hard-to-heal-wounds-1/file' },
  'complex-dressing': { ad: 'Clinical Skills (BC Open Textbook), Complex dressing change', url: 'https://opentextbc.ca/clinicalskills/chapter/4-5-complex-dressing-change/' },
  'zuber': { ad: 'Zuber TJ. The Mattress Sutures: Vertical, Horizontal, and Corner Stitch. Am Fam Physician 2002', url: 'https://www.aafp.org/pubs/afp/issues/2002/1215/p2231.html' },
  'amboss-kapama': { ad: 'AMBOSS, Wound closure techniques', url: 'https://www.amboss.com/us/knowledge/wound-closure-techniques' },
  'dermnet': { ad: 'DermNet, Suturing', url: 'https://pro.dermnetnz.org/procedures/suturing.html' },
  'msd-iplik': { ad: 'MSD Manual, Suture Materials (tablo)', url: 'https://msdmanuals.com/professional/multimedia/table/suture-materials' },
  'tidsskriftet': { ad: 'Tidsskriftet, Suture materials (2023 klinik derleme)', url: 'https://tidsskriftet.no/en/2023/06/clinical-review/suture-materials' },
  'aafp-yara': { ad: 'AAFP, Common Questions About Wound Care (2015)', url: 'https://www.aafp.org/afp/2015/0115/p86.html' },
  'aafp-laserasyon': { ad: 'AAFP, Laceration repair (2017)', url: 'https://aafp.org/afp/2017/0515/p628.html' },
  'perth': { ad: "Perth Children's Hospital, Lacerations kılavuzu", url: 'https://pch.health.wa.gov.au/For-health-professionals/Emergency-Department-Guidelines/Lacerations' },
  'racgp': { ad: 'RACGP, Selecting appropriate dressings (2022)', url: 'https://www1.racgp.org.au/ajgp/2022/november/selecting-appropriate-dressings' },
  'nice-esmpb2': { ad: 'NICE, Chronic wounds: advanced wound dressings', url: 'https://www.nice.org.uk/advice/esmpb2' },
  'dikis-alma-1': { ad: 'Dikiş alma süreleri: Medical Algorithms', url: 'https://www.medicalalgorithms.com/timing-the-removal-of-sutures-in-various-body-sites' },
  'dikis-alma-2': { ad: "Dikiş alma süreleri: Children's Mercy", url: 'https://childrensmercy.org/health-care-providers/evidence-based-practice/cpgs-cpms-and-eras-pathways/animal-bites/suture-removal' },
  'akg-mcmaster': { ad: 'Arter kan gazı: McMaster Textbook of Internal Medicine', url: 'https://empendium.com/mcmtextbook/chapter/B31.IV.24.5.3.3.' },
  'akg-lsuhsc': { ad: 'Arter kan gazı: LSUHSC işlem el kitabı', url: 'https://www.medschool.lsuhsc.edu/medical_education/Undergraduate/csi/Procedure%20Manual/abg.html' },
  'pmc-eponim': { ad: 'Eponim aletler: PMC derlemesi', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5508296' },
  'wikipedia-aletler': { ad: 'Wikipedia, Instruments used in general surgery', url: 'https://en.wikipedia.org/wiki/Instruments_used_in_general_surgery' },
  'klimik': { ad: 'Türkçe alet adları: Klimik, cerrahi aletler sunumu', url: 'https://www.klimik.org.tr/wp-content/uploads/2026/06/Dilek-Zenciroglu-1-klimik-dz-cerrahi-aletlerpaketleme.pdf' },
  'amboss-atlas': { ad: 'AMBOSS alet atlası', url: 'https://www.amboss.com/us/knowledge/atlas-of-surgical-instruments-and-equipment' },
  'etimoloji': { ad: 'Kelime kökenleri genel etimoloji bilgisidir (Nişanyan Sözlük ve Etymonline\'dan doğrulanabilir); eponimlerdeki kişi bilgileri kaynaklardaki derlemelere dayanır.' },
};

/** Sayfa grupları için hazır listeler. */
export const KAYNAK_GRUPLARI = {
  aletler: ['pmc-eponim', 'wikipedia-aletler', 'klimik', 'amboss-atlas', 'etimoloji'],
  dikis: ['zuber', 'amboss-kapama', 'dermnet', 'aafp-laserasyon', 'perth'],
};
