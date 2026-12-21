import { live } from './domains.mjs';
export const gameURL = live('sancak');
export const itchGame = 'https://theomgdev.itch.io/sancak';
export const gameRepo = 'https://github.com/theomgdev/sancak';
export const paths = {en:'/projects/sancak/',tr:'/tr/projeler/sancak/'};
export const gameCopy = {
  en: {
    title: 'Sancak, a procedural medieval browser RPG | Cahit Karahan',
    description: 'Explore Sancak, a browser RPG inspired by medieval Anatolia. Compare the same town at dawn and after dark, then start a campaign in Turkish or English.',
    tag: 'Browser RPG · JavaScript / WebGL',
    play: 'Play Sancak', about: 'How I built Sancak',
    intro: 'A small company at the town gate, a few coins and a road out of sight. I built Sancak to see how much of a living medieval world I could fit into a browser tab.',
    card: 'Follow a caravan across the steppe, secure a council vote or raise an heir. The game draws its towns and landscapes from a seed. Move beyond the last town you know and the map keeps growing.',
    river: 'Gelanburg, a walled town beside a river crossing',
    grove: 'A clearing with pines, broadleaf trees and spring flowers',
    light: 'Compare daylight and lamplight in Dotekkent',
    day: 'Morning', night: 'Night', drag: 'Move the divider to change the light in Dotekkent.',
    access: 'Single player · Turkish and English (beta) · 18+',
    chapter: 'World building', heading: 'From a river bend to a market stall',
    chapters: [
      ['The road follows the land', 'Look at the crossing below Gelanburg. A river shapes the bank, the bank constrains where walls can stand, and the gate gives the village tracks a destination. I wanted the road to tell you something about the town before you entered it.'],
      ['A forest at two distances', 'From a distance you need the outline of the forest. Up close you can see tufts of grass lean in the wind. I place the roots on the triangles the browser draws and reuse the geometry across thousands of plants.'],
      ['The story carries on', 'A vote costs influence. An arranged marriage moves money between houses. A child can learn a trade over four seasons and take those skills into the next reign. When the leader dies, you choose who carries the banner.']
    ],
    note: 'Campaigns are stored in the browser you play in. Press H to pause and hide the interface for a closer look, or M to open the atlas.',
    back:'More browser projects'
  },
  tr: {
    title: 'Sancak, Anadolu esintili ortaçağ rol yapma oyunu | Cahit Karahan',
    description: 'Sancak’ın tarayıcıda üretilen dünyasını keşfet. Dotekkent’i sabah ve gece ışığında karşılaştır, sonra Türkçe veya İngilizce bir sefere çık.',
    tag: 'Tarayıcıda rol yapma oyunu · JavaScript / WebGL',
    play: 'Sancak’ı oyna', about: 'Sancak’ı nasıl yaptım?',
    intro: 'Şehir kapısında küçük bir bölük, kesende birkaç altın, önünde ucu görünmeyen bir yol. Sancak’ı yaparken bir tarayıcı sekmesine ne kadar büyük ve canlı bir ortaçağ dünyası sığdırabileceğimi merak ettim.',
    card: 'Bozkırda bir kervanın izini sür, divanda oy topla ya da bir varis yetiştir. Şehirler ve arazi tek bir tohumdan doğuyor. Bildiğin son kasabayı geride bırakınca harita büyümeye devam ediyor.',
    river: 'Nehir geçidinin kıyısındaki surlu Gelanburg şehri',
    grove: 'Çamlar, geniş yapraklı ağaçlar ve bahar çiçekleriyle bir orman açıklığı',
    light: 'Dotekkent’te gün ışığı ve kandil ışığını karşılaştır',
    day: 'Sabah', night: 'Gece', drag: 'Çizgiyi kaydırarak Dotekkent’in ışığını değiştir.',
    access: 'Tek oyunculu · Türkçe ve İngilizce (beta) · 18+',
    chapter: 'Dünya tasarımı', heading: 'Nehrin kıvrımından pazar tezgâhına',
    chapters: [
      ['Yolu arazi belirliyor', 'Gelanburg’un aşağısındaki geçide bak. Nehir kıyıyı biçimlendiriyor, kıyı surların nereden geçeceğini belirliyor. Köylerden çıkan yollar şehrin kapısında buluşuyor. Oyuncunun daha içeri girmeden şehir hakkında bir şeyler sezmesini istedim.'],
      ['Uzaktan orman, yakından çayır', 'Uzaktayken ormanın sınırını seçmek yetiyor. Yaklaştığında otların rüzgârla eğildiğini görebiliyorsun. Kökleri tarayıcının çizdiği yüzeye tek tek oturtuyorum. Aynı geometriyi binlerce bitkide kullanarak çizim yükünü azaltıyorum.'],
      ['Sancağı kim devralacak?', 'Divanda oy toplamak nüfuz istiyor. Görücü usulü evlilikte iki hane arasında başlık ve çeyiz el değiştiriyor. Bir çocuk dört mevsim boyunca ustadan öğrendiklerini bir sonraki saltanata taşıyabiliyor. Hanedan reisi öldüğünde kiminle devam edeceğini sen seçiyorsun.']
    ],
    note: 'Seferlerin oynadığın tarayıcıda saklanıyor. H ile zamanı durdurup arayüzü gizleyebilir, M ile atlası açabilirsin.',
    back:'Diğer tarayıcı projeleri'
  }
};
