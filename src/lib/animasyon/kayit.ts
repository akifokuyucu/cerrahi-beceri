// @ts-nocheck
// Animasyon kimliği → çizimi kuran işlev. kur(svgler, baglam) bir ciz(p) işlevi döndürür.
// baglam.adimaGit(n): etkileşimli çizimler (ör. parçaya dokununca) için oynatıcıyı o adıma götürür.
import { kur as basitTekTek } from './basit-tek-tek';
import { kur as igneAnatomisi } from './igne-anatomisi';
import { kur as igneKesitleri } from './igne-kesitleri';
import { kur as egrilik } from './egrilik';
import { kur as igneTutma } from './igne-tutma';
import { kur as uspOlcegi } from './usp-olcegi';
import { kur as pansumanDegistirme } from './pansuman-degistirme';
import { kur as temizlemeYonu } from './temizleme-yonu';
import { kur as tamponlama } from './tamponlama';
import { kur as kapaliAcik } from './kapali-acik';
import { kur as tamponlamaKarsilastirma } from './tamponlama-karsilastirma';
import * as D from './dikisler';

export const KAYIT = {
  'basit-tek-tek': basitTekTek,
  'igne-anatomisi': igneAnatomisi,
  'igne-kesitleri': igneKesitleri,
  egrilik,
  'igne-tutma': igneTutma,
  'usp-olcegi': uspOlcegi,
  'pansuman-degistirme': pansumanDegistirme,
  'temizleme-yonu': temizlemeYonu,
  tamponlama,
  'tamponlama-karsilastirma': tamponlamaKarsilastirma,
  'kapali-acik': kapaliAcik,
  'basit-devamli': D.basitDevamli,
  'kilitli-devamli': D.kilitliDevamli,
  'dikey-matris': D.dikeyMatris,
  'yatay-matris': D.yatayMatris,
  'kose-dikisi': D.koseDikisi,
  intradermal: D.intradermal,
  'gomulu-dermal': D.gomuluDermal,
  'sekiz-dikis': D.sekizDikis,
  'kese-agzi': D.keseAgzi,
};
