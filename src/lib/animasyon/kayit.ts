// @ts-nocheck
// Animasyon kimliği → çizimi kuran işlev. kur(svgler, baglam) bir ciz(p) işlevi döndürür.
// baglam.adimaGit(n): etkileşimli çizimler (ör. parçaya dokununca) için oynatıcıyı o adıma götürür.
import { kur as basitTekTek } from './basit-tek-tek';
import { kur as igneAnatomisi } from './igne-anatomisi';
import { kur as igneKesitleri } from './igne-kesitleri';
import { kur as egrilik } from './egrilik';
import { kur as igneTutma } from './igne-tutma';
import { kur as uspOlcegi } from './usp-olcegi';

export const KAYIT = {
  'basit-tek-tek': basitTekTek,
  'igne-anatomisi': igneAnatomisi,
  'igne-kesitleri': igneKesitleri,
  egrilik,
  'igne-tutma': igneTutma,
  'usp-olcegi': uspOlcegi,
};
