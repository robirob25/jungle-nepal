export interface RecommendedTour {
  id: string;
  url: string;
  title: string;
  eyebrow: string;
  location: string;
  duration: string;
  price: string;
  priceNote: string;
  summary: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
}

type Lang = 'fr' | 'en';

interface TourCatalogEntry {
  fr: RecommendedTour;
  en: RecommendedTour;
}

const TOUR_CATALOG: Record<string, TourCatalogEntry> = {
  'safari-pied-bardia': {
    fr: {
      id: 'safari-pied-bardia',
      url: '/tours/safari-pied-bardia/',
      title: 'Safari à pied au Parc National de Bardia',
      eyebrow: 'Activité recommandée',
      location: 'Parc national de Bardia',
      duration: '1 journée',
      price: '50 €',
      priceNote: '/ pers.',
      summary: 'Journée complète de pistage silencieux à pied avec 2 guides naturalistes Tharu certifiés (max 4 voyageurs par équipe), permis officiel inclus.',
      image: '/assets/tours_thumbs/safari_pied_guide_jungle_bardia.webp',
      imageAlt: 'Safari à pied dans la jungle du parc national de Bardia avec pisteurs Tharu',
      ctaLabel: 'Découvrir le safari'
    },
    en: {
      id: 'bardia-walking-safari',
      url: '/en/tours/bardia-walking-safari/',
      title: 'Bardia Walking Tiger Safari',
      eyebrow: 'Recommended experience',
      location: 'Bardia National Park',
      duration: 'Full day',
      price: '50 €',
      priceNote: '/ person',
      summary: 'Full-day silent on-foot tracking with 2 state-certified Tharu master naturalists (max 4 guests per team), national park permit included.',
      image: '/assets/tours_thumbs/safari_pied_guide_jungle_bardia.webp',
      imageAlt: 'Walking safari in Bardia National Park with native Tharu trackers',
      ctaLabel: 'Explore this safari'
    }
  },
  'safari-pied-chitwan': {
    fr: {
      id: 'safari-pied-chitwan',
      url: '/tours/safari-pied-chitwan/',
      title: 'Safari à pied au Parc National de Chitwan',
      eyebrow: 'Activité recommandée',
      location: 'Parc national de Chitwan',
      duration: '1 journée',
      price: '70 €',
      priceNote: '/ pers.',
      summary: 'Immersion à pied hors des foules à la rencontre du rhinocéros unicorne et de l’ours lippu avec 2 guides locaux certifiés, 0 % éléphant captif.',
      image: '/assets/tours_thumbs/safari_pied_chitwan_guide_sourire.webp',
      imageAlt: 'Safari à pied éthique au parc national de Chitwan',
      ctaLabel: 'Découvrir le safari'
    },
    en: {
      id: 'chitwan-walking-safari',
      url: '/en/tours/chitwan-walking-safari/',
      title: 'Chitwan Rhino Walking Safari',
      eyebrow: 'Recommended experience',
      location: 'Chitwan National Park',
      duration: 'Full day',
      price: '70 €',
      priceNote: '/ person',
      summary: 'Crowd-free on-foot immersion tracking one-horned rhinos and sloth bears with 2 certified local naturalists, strictly 0% captive elephants.',
      image: '/assets/tours_thumbs/safari_pied_chitwan_guide_sourire.webp',
      imageAlt: 'Ethical walking safari in Chitwan National Park',
      ctaLabel: 'Explore this safari'
    }
  },
  'rafting-safari-bardia': {
    fr: {
      id: 'rafting-safari-bardia',
      url: '/tours/rafting-safari-bardia/',
      title: 'Rafting Safari sur la rivière Karnali à Bardia',
      eyebrow: 'Expérience recommandée',
      location: 'Rivière Karnali — Bardia',
      duration: '1 journée',
      price: '190 €',
      priceNote: '/ pers. (dégressif)',
      summary: 'Descente silencieuse au fil de l’eau entre plages de sable et gorges sauvages pour observer dauphins du Gange, gavials, éléphants et tigres.',
      image: '/assets/tours_thumbs/rafting_karnali_descente_guide_voyageur.webp',
      imageAlt: 'Rafting safari silencieux sur la rivière Karnali à Bardia',
      ctaLabel: 'Voir cette sortie'
    },
    en: {
      id: 'bardia-rafting-safari',
      url: '/en/tours/bardia-rafting-safari/',
      title: 'Karnali River Rafting & Wildlife Safari',
      eyebrow: 'Recommended experience',
      location: 'Karnali River — Bardia',
      duration: 'Full day',
      price: '190 €',
      priceNote: '/ person (sliding rate)',
      summary: 'Silent wildlife float along the wild Karnali River to spot Gangetic river dolphins, gharial crocodiles, wild elephants, and Bengal tigers.',
      image: '/assets/tours_thumbs/rafting_karnali_descente_guide_voyageur.webp',
      imageAlt: 'Silent wildlife rafting safari on the Karnali River in Bardia',
      ctaLabel: 'View this excursion'
    }
  },
  'bardia-explorateur': {
    fr: {
      id: 'bardia-explorateur',
      url: '/tours/bardia-explorateur/',
      title: 'Bardia Explorateur — 5 jours dans la jungle',
      eyebrow: 'Circuit recommandé',
      location: 'Parc national de Bardia',
      duration: '5 jours',
      price: '490 €',
      priceNote: '/ pers.',
      summary: 'Notre séjour best-seller tout compris en éco-lodge au cœur de Bardia : safaris à pied, Jeep 4x4 et rivière avec nos maîtres pisteurs natifs.',
      image: '/assets/original_site/tigre_bardia.webp',
      imageAlt: 'Tigre du Bengale sauvage au parc national de Bardia',
      ctaLabel: 'Voir le circuit'
    },
    en: {
      id: 'bardia-tiger-safari-5-days',
      url: '/en/tours/bardia-tiger-safari-5-days/',
      title: 'Bardia Tiger Safari Explorer — 5 Days',
      eyebrow: 'Recommended tour',
      location: 'Bardia National Park',
      duration: '5 days',
      price: '490 €',
      priceNote: '/ person',
      summary: 'Our flagship all-inclusive eco-lodge stay in Bardia combining walking tiger tracking, open 4x4 Jeep drives, and river safaris with Tharu trackers.',
      image: '/assets/original_site/tigre_bardia.webp',
      imageAlt: 'Wild Bengal tiger in Bardia National Park Nepal',
      ctaLabel: 'View this tour'
    }
  },
  'babai-special': {
    fr: {
      id: 'babai-special',
      url: '/tours/babai-special/',
      title: 'Babai Spécial Tigres — Vallée sauvage (5 jours)',
      eyebrow: 'Circuit recommandé',
      location: 'Vallée de Babai — Bardia',
      duration: '5 jours',
      price: '900 €',
      priceNote: '/ pers.',
      summary: 'Affûts photographiques et pistage intensif dans le secteur le plus isolé et le plus dense en tigres du Bengale de tout le Népal.',
      image: '/assets/original_site/elephant_bardia.webp',
      imageAlt: 'Expédition faune sauvage dans la vallée isolée de Babai à Bardia',
      ctaLabel: 'Voir le circuit'
    },
    en: {
      id: 'babai-valley-tiger-tracking-5-days',
      url: '/en/tours/babai-valley-tiger-tracking-5-days/',
      title: 'Babai Valley Tiger Tracking Special — 5 Days',
      eyebrow: 'Recommended tour',
      location: 'Babai Valley — Bardia',
      duration: '5 days',
      price: '900 €',
      priceNote: '/ person',
      summary: 'Intensive wildlife tracking and photography hides inside Nepal’s most remote valley, boasting the highest wild Bengal tiger density.',
      image: '/assets/original_site/elephant_bardia.webp',
      imageAlt: 'Wildlife tracking expedition in the remote Babai Valley of Bardia',
      ctaLabel: 'View this tour'
    }
  },
  'bardia-babai-camping': {
    fr: {
      id: 'bardia-babai-camping',
      url: '/tours/bardia-babai-camping/',
      title: 'Bardia Vallée de Babai — Camping sauvage (8 jours)',
      eyebrow: 'Expédition recommandée',
      location: 'Vallée de Babai — Bardia',
      duration: '8 jours',
      price: '1 200 €',
      priceNote: '/ pers.',
      summary: 'Nuits sous tente en pleine jungle avec feu de camp, écoute nocturne et pistage dès l’aube sur les traces fraîches du tigre et des éléphants.',
      image: '/assets/original_site/babai_walk.webp',
      imageAlt: 'Camping sauvage et safari à pied dans la vallée de Babai au Népal',
      ctaLabel: 'Voir l’expédition'
    },
    en: {
      id: 'babai-valley-wild-camping-safari',
      url: '/en/tours/babai-valley-wild-camping-safari/',
      title: 'Babai Valley Wild Camping Safari — 8 Days',
      eyebrow: 'Recommended expedition',
      location: 'Babai Valley — Bardia',
      duration: '8 days',
      price: '1,200 €',
      priceNote: '/ person',
      summary: 'Immersive bush camping deep inside wild jungle with campfires, night soundscapes, and dawn on-foot tracking with native Tharu guides.',
      image: '/assets/original_site/babai_walk.webp',
      imageAlt: 'Wild bush camping and walking safari in Bardia Babai Valley',
      ctaLabel: 'View expedition'
    }
  },
  'safari-chitwan-3-jours': {
    fr: {
      id: 'safari-chitwan-3-jours',
      url: '/tours/safari-chitwan-3-jours/',
      title: 'Chitwan 3 jours / 2 nuits — Safari éthique post-trek',
      eyebrow: 'Circuit recommandé',
      location: 'Parc national de Chitwan',
      duration: '3 jours',
      price: '490 €',
      priceNote: '/ pers.',
      summary: 'L’extension idéale après un trek : hôtel avec piscine, pension complète, pirogue sur la Rapti, safari à pied et Jeep 4x4 privatisée.',
      image: '/assets/tours_thumbs/safari_jeep_rhino_eau_chitwan.webp',
      imageAlt: 'Rhinocéros unicorne dans la rivière au parc national de Chitwan',
      ctaLabel: 'Voir le circuit'
    },
    en: {
      id: 'chitwan-3-days-safari-post-trek',
      url: '/en/tours/chitwan-3-days-safari-post-trek/',
      title: 'Chitwan 3 Days / 2 Nights — Post-Trek Ethical Safari',
      eyebrow: 'Recommended tour',
      location: 'Chitwan National Park',
      duration: '3 days',
      price: '490 €',
      priceNote: '/ person',
      summary: 'The seamless post-trek wildlife escape: eco-resort with pool, full board, dugout canoe drift, walking safari, and private 4x4 Jeep.',
      image: '/assets/tours_thumbs/safari_jeep_rhino_eau_chitwan.webp',
      imageAlt: 'Greater one-horned rhinoceros in Chitwan National Park Nepal',
      ctaLabel: 'View this tour'
    }
  },
  'pokhara-chitwan-safari-transfert-katmandou': {
    fr: {
      id: 'pokhara-chitwan-safari-transfert-katmandou',
      url: '/tours/pokhara-chitwan-safari-transfert-katmandou/',
      title: 'De Pokhara à Katmandou via Chitwan — Safari 3 jours',
      eyebrow: 'Circuit recommandé',
      location: 'Pokhara — Chitwan — Katmandou',
      duration: '3 jours',
      price: '590 €',
      priceNote: '/ pers.',
      summary: 'Logistique 100 % clé en main : prise en charge à Pokhara, 2 nuits de safari rhinocéros à Chitwan et transfert direct jusqu’à Katmandou.',
      image: '/assets/snow-leopard/pokhara_lake.webp',
      imageAlt: 'Transfert Pokhara Chitwan Katmandou avec safari éthique',
      ctaLabel: 'Voir le circuit'
    },
    en: {
      id: 'pokhara-to-chitwan-safari-transfer-kathmandu',
      url: '/en/tours/pokhara-to-chitwan-safari-transfer-kathmandu/',
      title: 'Pokhara to Kathmandu via Chitwan — 3-Day Safari',
      eyebrow: 'Recommended tour',
      location: 'Pokhara — Chitwan — Kathmandu',
      duration: '3 days',
      price: '590 €',
      priceNote: '/ person',
      summary: 'All-in-one overland transition: hotel pick-up in Pokhara, 2-night ethical rhino safari in Chitwan, and direct transfer to Kathmandu.',
      image: '/assets/snow-leopard/pokhara_lake.webp',
      imageAlt: 'Pokhara to Chitwan ethical safari and Kathmandu transfer',
      ctaLabel: 'View this tour'
    }
  },
  'chitwan-culture': {
    fr: {
      id: 'chitwan-culture',
      url: '/tours/chitwan-culture/',
      title: 'Chitwan — Culture Tharu et jungle sauvage (4 jours)',
      eyebrow: 'Circuit recommandé',
      location: 'Parc national de Chitwan',
      duration: '4 jours',
      price: '590 €',
      priceNote: '/ pers.',
      summary: 'Quatre jours pour explorer les zones reculées de Chitwan à pied, en Jeep et en pirogue sur la Rapti, à la rencontre des rhinocéros et des villages Tharu.',
      image: '/assets/original_site/chitwan_rhino.webp',
      imageAlt: 'Grand rhinocéros unicorne au parc national de Chitwan',
      ctaLabel: 'Voir le circuit'
    },
    en: {
      id: 'chitwan-safari-cultural-tour',
      url: '/en/tours/chitwan-safari-cultural-tour/',
      title: 'Chitwan Wildlife & Tharu Culture Tour — 4 Days',
      eyebrow: 'Recommended tour',
      location: 'Chitwan National Park',
      duration: '4 days',
      price: '590 €',
      priceNote: '/ person',
      summary: 'Four days exploring Chitwan’s untouched sectors on foot, by open Jeep, and by river canoe to encounter armored rhinos and authentic Tharu villages.',
      image: '/assets/original_site/chitwan_rhino.webp',
      imageAlt: 'One-horned rhinoceros in Chitwan National Park',
      ctaLabel: 'View this tour'
    }
  },
  'chitwan-bardia-complete': {
    fr: {
      id: 'chitwan-bardia-complete',
      url: '/tours/chitwan-bardia-complete/',
      title: 'Chitwan + Bardia — L’aventure jungle complète (12 jours)',
      eyebrow: 'Circuit recommandé',
      location: 'Chitwan & Bardia',
      duration: '12 jours',
      price: '1 990 €',
      priceNote: '/ pers.',
      summary: 'Pourquoi choisir entre Chitwan et Bardia ? Combinez les deux plus grands sanctuaires animaliers du Népal en micro-groupe de 4 à 10 voyageurs.',
      image: '/assets/drive_photos/julien_tigre_bengale2.webp',
      imageAlt: 'Safari combiné Chitwan et Bardia sur la piste du tigre du Bengale',
      ctaLabel: 'Voir le circuit'
    },
    en: {
      id: 'chitwan-bardia-combined-safari',
      url: '/en/tours/chitwan-bardia-combined-safari/',
      title: 'Chitwan + Bardia — Complete Combined Safari (12 Days)',
      eyebrow: 'Recommended tour',
      location: 'Chitwan & Bardia',
      duration: '12 days',
      price: '1,990 €',
      priceNote: '/ person',
      summary: 'Experience both of Nepal’s premier national parks in one seamless small-group journey: Chitwan’s rhinos and Bardia’s wild Royal Bengal tigers.',
      image: '/assets/drive_photos/julien_tigre_bengale2.webp',
      imageAlt: 'Combined Chitwan and Bardia Bengal tiger wildlife safari',
      ctaLabel: 'View this tour'
    }
  },
  'jungle-extreme': {
    fr: {
      id: 'jungle-extreme',
      url: '/tours/jungle-extreme/',
      title: 'Jungle Extrême — Spécial faune sauvage (15 jours)',
      eyebrow: 'Circuit recommandé',
      location: 'Bardia & Shuklaphanta',
      duration: '15 jours',
      price: '2 490 €',
      priceNote: '/ pers.',
      summary: 'Conçu pour les passionnés de faune rare, d’ornithologie et de photo animalière : Bardia, Shuklaphanta, cerfs des marais, léopards et tigres.',
      image: '/assets/drive_photos/julien_leopard_indien.webp',
      imageAlt: 'Léopard indien observé lors du circuit Jungle Extrême au Népal',
      ctaLabel: 'Voir le circuit'
    },
    en: {
      id: 'nepal-wildlife-safari-15-days',
      url: '/en/tours/nepal-wildlife-safari-15-days/',
      title: 'Nepal Wildlife Safari Extreme — 15 Days',
      eyebrow: 'Recommended tour',
      location: 'Bardia & Shuklaphanta',
      duration: '15 days',
      price: '2,490 €',
      priceNote: '/ person',
      summary: 'Tailored for wildlife enthusiasts, birders, and nature photographers across Bardia and Shuklaphanta: swamp deer, leopards, rare birds, and tigers.',
      image: '/assets/drive_photos/julien_leopard_indien.webp',
      imageAlt: 'Wild Indian leopard during Nepal Wildlife Safari Extreme',
      ctaLabel: 'View this tour'
    }
  },
  'nepal-sauvage': {
    fr: {
      id: 'nepal-sauvage',
      url: '/tours/nepal-sauvage/',
      title: 'Népal Sauvage — De la jungle aux Annapurnas (15 jours)',
      eyebrow: 'Circuit recommandé',
      location: 'Bardia, Annapurnas & Katmandou',
      duration: '15 jours',
      price: '2 290 €',
      priceNote: '/ pers.',
      summary: 'Notre circuit coup de cœur mêlant safari à pied sur les traces du tigre à Bardia, villages himalayens face aux Annapurnas et vallée de Katmandou.',
      image: '/assets/original_site/himalayas_sunrise_peaks.webp',
      imageAlt: 'Lever de soleil sur les Annapurnas combiné au safari à Bardia',
      ctaLabel: 'Voir le circuit'
    },
    en: {
      id: 'wild-nepal-safari-annapurna-trek',
      url: '/en/tours/wild-nepal-safari-annapurna-trek/',
      title: 'Wild Nepal — Jungle Safari & Annapurna Trek (15 Days)',
      eyebrow: 'Recommended tour',
      location: 'Bardia, Annapurnas & Kathmandu',
      duration: '15 days',
      price: '2,290 €',
      priceNote: '/ person',
      summary: 'Our signature expedition combining on-foot Bengal tiger tracking in Bardia, Himalayan foothills villages facing the Annapurnas, and Kathmandu.',
      image: '/assets/original_site/himalayas_sunrise_peaks.webp',
      imageAlt: 'Sunrise over the Annapurna peaks combined with Bardia jungle safari',
      ctaLabel: 'View this tour'
    }
  },
  'nepal-immersion-totale': {
    fr: {
      id: 'nepal-immersion-totale',
      url: '/tours/nepal-immersion-totale/',
      title: 'Népal Immersion Totale — Culture, faune et villages (14 jours)',
      eyebrow: 'Circuit recommandé',
      location: 'Katmandou, villages & Bardia',
      duration: '14 jours',
      price: '2 590 €',
      priceNote: '/ pers.',
      summary: 'Découvrir tout le Népal sans trek difficile : cités royales de Katmandou, nuits chez l’habitant dans les collines et safaris éthiques en jungle.',
      image: '/assets/drive_photos/adrien_bhaktapur2.webp',
      imageAlt: 'Immersion culturelle au Népal entre Bhaktapur et safari à Bardia',
      ctaLabel: 'Voir le circuit'
    },
    en: {
      id: 'nepal-wildlife-culture-immersion',
      url: '/en/tours/nepal-wildlife-culture-immersion/',
      title: 'Nepal Total Immersion — Culture & Wildlife (14 Days)',
      eyebrow: 'Recommended tour',
      location: 'Kathmandu, Villages & Bardia',
      duration: '14 days',
      price: '2,590 €',
      priceNote: '/ person',
      summary: 'Explore authentic Nepal without strenuous trekking: royal Kathmandu cities, welcoming hill homestays, and ethical wildlife safaris in the Terai.',
      image: '/assets/drive_photos/adrien_bhaktapur2.webp',
      imageAlt: 'Cultural heritage of Kathmandu valley and wildlife safari in Nepal',
      ctaLabel: 'View this tour'
    }
  },
  'dashain-immersion-culturelle': {
    fr: {
      id: 'dashain-immersion-culturelle',
      url: '/tours/dashain-immersion-culturelle/',
      title: 'Spécial Festival de Dashain — Immersion & Safari (15 jours)',
      eyebrow: 'Départ spécial 2027',
      location: 'Bardia, Annapurnas & Katmandou',
      duration: '15 jours',
      price: '2 490 €',
      priceNote: '/ pers.',
      summary: 'Célébrez le plus grand festival du Népal en immersion chez les familles Tharu et Gurung, combiné aux safaris tigres et rhinocéros (30 sept – 14 oct 2027).',
      image: '/assets/tours/dashain/dashain_trio_swing_sonu_adrien_samantha.webp',
      imageAlt: 'Immersion culturelle lors du festival de Dashain au Népal',
      ctaLabel: 'Voir ce départ'
    },
    en: {
      id: 'dashain-festival-tharu-cultural-tour',
      url: '/en/tours/dashain-festival-tharu-cultural-tour/',
      title: 'Dashain Festival & Tharu Cultural Immersion (15 Days)',
      eyebrow: '2027 Special Departure',
      location: 'Bardia, Annapurnas & Kathmandu',
      duration: '15 days',
      price: '2,490 €',
      priceNote: '/ person',
      summary: 'Celebrate Nepal’s grandest festival alongside Tharu and Gurung families, paired with ethical wildlife safaris (Sept 30 – Oct 14, 2027).',
      image: '/assets/tours/dashain/dashain_trio_swing_sonu_adrien_samantha.webp',
      imageAlt: 'Cultural immersion during Dashain Festival in Nepal',
      ctaLabel: 'View this departure'
    }
  },
  'rara-lake-bardia': {
    fr: {
      id: 'rara-lake-bardia',
      url: '/tours/rara-lake-bardia/',
      title: 'Lac Rara & Bardia — Hors des sentiers battus (17 jours)',
      eyebrow: 'Expédition recommandée',
      location: 'Ouest sauvage & Lac Rara',
      duration: '17 jours',
      price: '2 550 €',
      priceNote: '/ pers.',
      summary: 'Traversez l’ouest oublié du Népal jusqu’au lac alpin de Rara avant de redescendre pister la grande faune dans la jungle vierge de Bardia.',
      image: '/assets/original_site/lac_rara_orig.webp',
      imageAlt: 'Expédition au lac Rara et safari sauvage à Bardia',
      ctaLabel: 'Voir l’expédition'
    },
    en: {
      id: 'rara-lake-bardia-expedition',
      url: '/en/tours/rara-lake-bardia-expedition/',
      title: 'Rara Lake & Bardia — Off the Beaten Path (17 Days)',
      eyebrow: 'Recommended expedition',
      location: 'Wild Far West & Rara Lake',
      duration: '17 days',
      price: '2,550 €',
      priceNote: '/ person',
      summary: 'Journey deep into Nepal’s untouched far west to alpine Rara Lake before descending to track Bengal tigers in pristine Bardia National Park.',
      image: '/assets/original_site/lac_rara_orig.webp',
      imageAlt: 'Alpine Rara Lake and Bardia wild safari expedition',
      ctaLabel: 'View expedition'
    }
  },
  'panthere-des-neiges': {
    fr: {
      id: 'panthere-des-neiges',
      url: '/tours/panthere-des-neiges/',
      title: 'Expédition Panthère des Neiges Exclusive (17 jours)',
      eyebrow: 'Expédition recommandée',
      location: 'Hautes vallées himalayennes',
      duration: '17 jours',
      price: '4 300 €',
      priceNote: '/ pers.',
      summary: 'Sur les traces du fantôme des montagnes avec pisteurs spécialisés, longues-vues d’affût, camps chauffés et logistique haute altitude complète.',
      image: '/assets/snow-leopard/snow_leopard_portrait.webp',
      imageAlt: 'Panthère des neiges en haute altitude dans l’Himalaya népalais',
      ctaLabel: 'Voir l’expédition'
    },
    en: {
      id: 'snow-leopard-expedition-nepal',
      url: '/en/tours/snow-leopard-expedition-nepal/',
      title: 'Snow Leopard Exclusive Expedition Nepal (17 Days)',
      eyebrow: 'Recommended expedition',
      location: 'High Himalayan Valleys',
      duration: '17 days',
      price: '4,300 €',
      priceNote: '/ person',
      summary: 'Track the elusive ghost of the mountains alongside specialist Himalayan spotters, high-altitude camps, and dedicated wildlife viewing gear.',
      image: '/assets/snow-leopard/snow_leopard_portrait.webp',
      imageAlt: 'Wild snow leopard in the high Himalayas of Nepal',
      ctaLabel: 'View expedition'
    }
  }
};

/**
 * Intelligently selects the single most contextually relevant tour/activity
 * for any FR or EN blog post based on its slug and title.
 */
export function getRecommendedTourForPost(slug: string, _title: string, lang: Lang): RecommendedTour {
  const s = slug.toLowerCase();

  let key = 'bardia-explorateur';

  // 1. Snow leopard / Dolpo / Mustang / Blue sheep
  if (s.includes('panthere-des-neiges') || s.includes('snow-leopard') || s.includes('bharal') || s.includes('blue-sheep')) {
    key = 'panthere-des-neiges';
  }
  // 2. River wildlife: Ganges dolphin, gharial, crocodiles, canoe, rafting
  else if (
    s.includes('dauphin-du-gange') || s.includes('dolphin') ||
    s.includes('gavial') || s.includes('gharial') || s.includes('crocodile') ||
    s.includes('pirogue') || s.includes('rafting') || s.includes('canoe')
  ) {
    key = 'rafting-safari-bardia';
  }
  // 3. Bush camping / bivouac in jungle
  else if (s.includes('camping') || s.includes('bivouac')) {
    key = 'bardia-babai-camping';
  }
  // 4. Walking safari safety, danger, ethics, fitness, complete walking guide, day with Tharu trackers
  else if (
    s.includes('danger') || s.includes('securite-guide') || s.includes('safety-rules') ||
    s.includes('safari-a-pied-au-nepal') || s.includes('walking-safaris-in-nepal') ||
    s.includes('pistage-a-pied') || s.includes('walking-safari-nepal-tiger-tracking') ||
    s.includes('condition-physique') || s.includes('physical-fitness') ||
    s.includes('privilegier-la-marche') || s.includes('ethical-safari-nepal')
  ) {
    key = 'safari-pied-bardia';
  }
  // 5. Dashain festival & Tharu cultural traditions
  else if (s.includes('dashain') || s.includes('tihar') || s.includes('culture-tharu') || s.includes('tharu-cultur')) {
    key = 'dashain-immersion-culturelle';
  }
  // 6. Pokhara -> Chitwan -> Kathmandu transfer logistics
  else if (s.includes('comment-aller-a-chitwan') || s.includes('how-to-get-to-chitwan')) {
    key = 'pokhara-chitwan-safari-transfert-katmandou';
  }
  // 7. Chitwan after a trek
  else if (s.includes('chitwan-apres-un-trek') || s.includes('chitwan-safari-after-trek')) {
    key = 'safari-chitwan-3-jours';
  }
  // 8. Chitwan guide, Chitwan animals, One-horned rhino, anti-elephant-back safari
  else if (
    (s.includes('chitwan') && !s.includes('bardia')) ||
    s.includes('rhinoceros') || s.includes('rhino') ||
    s.includes('dos-elephant') || s.includes('elephant-back')
  ) {
    key = 'chitwan-culture';
  }
  // 9. Bardia vs Chitwan comparison, duration planning, family safari
  else if (
    s.includes('bardia-ou-chitwan') || s.includes('bardia-or-chitwan') ||
    s.includes('combien-de-jours') || s.includes('how-many-days') ||
    s.includes('en-famille') || s.includes('family-safari')
  ) {
    key = 'chitwan-bardia-complete';
  }
  // 10. Off-the-beaten-track Nepal (secret wild regions)
  else if (s.includes('hors-des-sentiers-battus') || s.includes('off-the-beaten-track')) {
    key = 'rara-lake-bardia';
  }
  // 11. Nepal without trekking
  else if (s.includes('sans-faire-de-trek') || s.includes('without-trekking')) {
    key = 'nepal-immersion-totale';
  }
  // 12. Combining trek & safari, 15-day itinerary, small-group / local agency overview
  else if (
    s.includes('combiner-trek') || s.includes('combining-trek') ||
    s.includes('circuit-nepal-15-jours') || s.includes('15-day-nepal-itinerary') ||
    s.includes('petit-groupe') || s.includes('small-group') ||
    s.includes('agence-locale') || s.includes('local-tour-operator') ||
    s.includes('agence-safari') || s.includes('expert-local-safari')
  ) {
    key = 'nepal-sauvage';
  }
  // 13. Tiger photography, Babai hides, intense tracking story, tracking art, jungle trekking
  else if (
    s.includes('safari-photo-tigre') || s.includes('tiger-photography') ||
    s.includes('chances-spots') || s.includes('sighting-chances') ||
    s.includes('pister-le-tigre') || s.includes('tracking-bengal-tigers') ||
    s.includes('art-du-pistage') || s.includes('jungle-tracking-art') ||
    s.includes('trek-jungle') || s.includes('jungle-trekking')
  ) {
    key = 'babai-special';
  }
  // 14. Shuklaphanta, swamp deer, birds/birdwatching/raptors, leopard, rare wildlife, reptiles, general wildlife photo, India+Nepal combo
  else if (
    s.includes('shuklaphanta') || s.includes('suklaphanta') ||
    s.includes('cerf-des-marais') || s.includes('swamp-deer') ||
    s.includes('oiseau') || s.includes('bird') || s.includes('ornitho') || s.includes('rapace') || s.includes('raptor') ||
    s.includes('leopard') || s.includes('animaux-rares') || s.includes('rare-wildlife') ||
    s.includes('reptile') || s.includes('safari-photo-au-nepal') || s.includes('photo-safari-gear') ||
    s.includes('combine-inde-nepal') || s.includes('india-nepal-wildlife')
  ) {
    key = 'jungle-extreme';
  }
  // 15. Default (Bardia guides, Bengal tiger overview, prices, seasons, packing, health, Bardia after trek, elephants, monkeys, deer, Nepal vs India/Africa)
  else {
    key = 'bardia-explorateur';
  }

  return TOUR_CATALOG[key][lang];
}

/**
 * Safely splits rendered HTML content at ~35% of its length on a top-level
 * closing block boundary (never inside a nested div, table, list, or figure).
 */
export function splitArticleHtmlAtTarget(html: string, targetRatio = 0.35): { before: string; after: string } {
  if (!html || html.length < 700) {
    return { before: html || '', after: '' };
  }

  // Track top-level nesting across container tags so we only split at depth 0
  const containerOpen = /^<(div|table|ul|ol|figure|blockquote|section|details)\b[^>]*>/i;
  const containerClose = /^<\/(div|table|ul|ol|figure|blockquote|section|details)>/i;
  const pClose = /^<\/p>/i;

  const tagRegex = /<\/?(?:div|table|ul|ol|figure|blockquote|section|details|p)\b[^>]*>/gi;
  let depth = 0;
  const candidates: number[] = [];

  let match: RegExpExecArray | null;
  while ((match = tagRegex.exec(html)) !== null) {
    const token = match[0];
    const endPos = match.index + token.length;

    if (containerOpen.test(token) && !token.endsWith('/>')) {
      depth++;
    } else if (containerClose.test(token)) {
      depth = Math.max(0, depth - 1);
      if (depth === 0) {
        candidates.push(endPos);
      }
    } else if (pClose.test(token) && depth === 0) {
      candidates.push(endPos);
    }
  }

  if (candidates.length < 2) {
    return { before: html, after: '' };
  }

  const targetIndex = Math.floor(html.length * targetRatio);
  const minIndex = Math.floor(html.length * 0.20);
  const maxIndex = Math.floor(html.length * 0.55);

  // Filter candidates in a natural mid-upper window (20%–55%), avoiding any spot directly before an existing CTA div
  const validCandidates = candidates.filter((pos) => {
    if (pos < minIndex || pos > maxIndex) return false;
    const lookahead = html.slice(pos, pos + 140);
    if (lookahead.includes('blog-cta-card')) return false;
    return true;
  });

  const pool = validCandidates.length > 0 ? validCandidates : candidates.filter((pos) => pos > 250 && pos < html.length - 250);
  if (pool.length === 0) {
    return { before: html, after: '' };
  }

  let bestPos = pool[0];
  let bestDiff = Math.abs(bestPos - targetIndex);
  for (const pos of pool) {
    const diff = Math.abs(pos - targetIndex);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestPos = pos;
    }
  }

  return {
    before: html.slice(0, bestPos),
    after: html.slice(bestPos)
  };
}
