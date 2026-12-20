/* =========================================================
 * DATA JENIS HPIK – Kepkaban Karantina Indonesia No. 677/2025
 * Tempelkan teks CSV (pemisah titik koma) di antara tanda ` dan `;
 * ========================================================= */
const HPIK_CSV = `
id;kelompok;jenis;penyakit;organisme;golongan;inang;halaman
PISCES-V01;Pisces;Virus;Infection with ictalurid herpesvirus-1;Ictalurid herpesvirus-1;I;Blue catfish (Ictalurus furcatus);3
PISCES-V01;Pisces;Virus;Infection with ictalurid herpesvirus-1;Ictalurid herpesvirus-1;I;Channel catfish (Ictalurus punctatus);3
PISCES-V01;Pisces;Virus;Infection with ictalurid herpesvirus-1;Ictalurid herpesvirus-1;I;European catfish (Silurus glanis);3
PISCES-V01;Pisces;Virus;Infection with ictalurid herpesvirus-1;Ictalurid herpesvirus-1;I;White catfish (Ictalurus catus, I. cams);3
PISCES-V01;Pisces;Virus;Infection with ictalurid herpesvirus-1;Ictalurid herpesvirus-1;I;I. punctatus x I. furcatus;3
PISCES-V02;Pisces;Virus;Infection with ictalurid herpesvirus-2;Ictalurid herpesvirus-2;I;Black bullhead (Ictalurus melas);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Bighead carp (Aristichthys nobilis);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Bream (Abramis brama);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Catla (Gibelion catla);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Common carp (Cyprinus carpio);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Crucian carp (Carassius carassius);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;European catfish (Silurus glanis);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Golden shiner (Notemigonus crysoleucas);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Goldfish (Carassius auratus);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Grass carp (Ctenopharyngodon idella);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Guppy (Poecilia reticulate, Lebistes reticulatus);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Koi carp (Cyprinus carpio koi);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Mrigal carp (Cirrhinus cirrhosus);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Orfe (Leuciscus idus);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Roach (Rutilus rutilus);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Rohu (Labeo rohita);3
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Silver carp (Hypophthalmichthys molitrix);4
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Tench (Tinca tinca);4
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Zebra Fish (Danio rerio);4
PISCES-V03;Pisces;Virus;Infection with spring viraemia of carp virus;Spring viraemia of carp virus (SVCV);I;Sheatfish/European catfish (Silurus glanis);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Arctic char (Salvelinus alpinus);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Atlantic salmon (Salmo salar);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Brook trout (Salvelinus fontinalis);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Brown trout (Salmo trutta);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Chinook salmon (Oncorhynchus tshawytscha);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Chum salmon (Oncorhynchus keta);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Coho salmon (Oncorhynchus kisutch);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Cutthroat trout (Salmo clarki);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Lake trout (Salvelinus namaycush);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Masu salmon (Oncorhynchus masou);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Marble trout (Salmo marmoratus);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Rainbow trout (Oncorhynchus mykiss);4
PISCES-V04;Pisces;Virus;Infection with infectious haematopoietic necrosis virus;Infectious haematopoietic necrosis virus (IHNV);I;Sockeye salmon (Oncorhynchus nerka);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Banggai cardinal fish (Pterapogon kauderni);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Bastard halibut (Paralichthys olivaceus);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Blackhead seabream (Acanthopagrus schlegeli);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Brown-marbled grouper (Epinephelus fuscoguttatus);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Chicken grunt (Parapristipoma trilineatum);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Chinese emperor (Lethrinus haematopterus);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Chinese perch (Siniperca chuatsi);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Chub mackerel (Scomber japonicus);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Cobia (Rachycentron canadum);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Continental seabass (Lateolabrax sp.);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Crescent sweetlips (Plectorhinchus cinctus);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Crimson sea bream (Evynnis japonica);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Croceine croaker (Pseudosciaena crocea);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Flathead grey mullet (Mugil cephalus);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Greater amberjack (Seriola dumerili);4
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Grouper (Epinephelus spp.);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Hybrid of striped sea bass and white bass (Morone saxatilis × M. chrysops);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Hybrid of yellowtail amberjack and japanese amberjack (S. lalandi × S. quinqueradiata);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Japanese amberjack (Seriola quinqueradiata);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Japanese jack mackerel (Trachurus japonicus);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Japanese parrotfish (Oplegnathus fasciatus);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Japanese sea bass (Lateolabrax japonicas);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Japanese spanish mackerel (Scomberomorus niphonius);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Largemouth bass (Micropterus salmoides);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Northern bluefin tuna (Thunnus thynnus);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Red drum (Sciaenops ocellatus);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Red sea bream (Pagrus major);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Korean rockfish (Sebastes schlegelii);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Sea bass (Lates calcarifer);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Spangled emperor (Lethrinus nebulosus);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Spotted halibut (Verasper variegatus);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Spotted knifejaw (Oplegnathus punctatus);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Skipjack trevally (Pseudocaranx dentex);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Snubnose pompano (Trachinotus blochii);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Torafugu (Takifugu rubripes);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Yellowfin sea bream (Acanthopagrus latus);5
PISCES-V05-RSIV;Pisces;Virus;Infection with Megalocytivirus;Red sea bream iridovirus (RSIV);I;Yellowtail amberjack (Seriola lalandi);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Banggai cardinal fish (Pterapogon kauderni);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Barramundi perch (Lates calcalifer);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Betta (Betta spp.);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Brown marbled grouper (Epinephelus fuscoguttatus);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Chinese perch (Siniperca chuatsi);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Dwarf gouramy (Trichogaster lalius);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Flathead mullet (Mugil cephalus);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Giant gouramy (Osphronemus goramy);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Giant grouper (Epinephelus lanceolatus);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Guppy (Poecilia reticulata);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Large mouth bass (Micropterus salmoides);5
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Murray cod (Maccullochella peelii peelii);6
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Orange spotted grouper (Epinephelus coioides);6
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Red drum (Sciaenops ocellatus);6
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Southern platyfish (Xiphophorus maculatus);6
PISCES-V05-ISKNV;Pisces;Virus;Infection with Megalocytivirus;Infectious spleen and kidney necrosis virus (ISKNV) / Megalocytivirus pagrus 1;I;Marble sleepy goby (Oxyeleotris marmoratus);6
PISCES-V05-TRBIV;Pisces;Virus;Infection with Megalocytivirus;Turbot reddish body iridovirus (TRBIV);I;Bastard halibut (Paralichthys olivaceus);6
PISCES-V05-TRBIV;Pisces;Virus;Infection with Megalocytivirus;Turbot reddish body iridovirus (TRBIV);I;Barred knifejaw (Oplegnathus fasciatus);6
PISCES-V05-TRBIV;Pisces;Virus;Infection with Megalocytivirus;Turbot reddish body iridovirus (TRBIV);I;Sea perch (Lateolabrax japonicas);6
PISCES-V05-TRBIV;Pisces;Virus;Infection with Megalocytivirus;Turbot reddish body iridovirus (TRBIV);I;Stone flounder (Kareius bicoloratus);6
PISCES-V05-TRBIV;Pisces;Virus;Infection with Megalocytivirus;Turbot reddish body iridovirus (TRBIV);I;Turbot (Scophthalmus maximus);6
PISCES-V06;Pisces;Virus;Grouper iridoviral disease;Grouper iridovirus (GIV)/Grouper iridovirus of Taiwan (TGIV)/Singapore grouper iridovirus (SGIV);I;Brown marbled grouper (Epinephelus fuscoguttatus);6
PISCES-V06;Pisces;Virus;Grouper iridoviral disease;Grouper iridovirus (GIV)/Grouper iridovirus of Taiwan (TGIV)/Singapore grouper iridovirus (SGIV);I;Coral trout (Plectropomus leopardus);6
PISCES-V06;Pisces;Virus;Grouper iridoviral disease;Grouper iridovirus (GIV)/Grouper iridovirus of Taiwan (TGIV)/Singapore grouper iridovirus (SGIV);I;Estuary cod (Epinephelus tauvina);6
PISCES-V06;Pisces;Virus;Grouper iridoviral disease;Grouper iridovirus (GIV)/Grouper iridovirus of Taiwan (TGIV)/Singapore grouper iridovirus (SGIV);I;Giant grouper, Kerapu kertang (Epinephelus lanceolatus);6
PISCES-V06;Pisces;Virus;Grouper iridoviral disease;Grouper iridovirus (GIV)/Grouper iridovirus of Taiwan (TGIV)/Singapore grouper iridovirus (SGIV);I;Grouper and estuary cod (Epinephelus spp.);6
PISCES-V06;Pisces;Virus;Grouper iridoviral disease;Grouper iridovirus (GIV)/Grouper iridovirus of Taiwan (TGIV)/Singapore grouper iridovirus (SGIV);I;Malabar grouper (Epinephelus malabaricus);6
PISCES-V06;Pisces;Virus;Grouper iridoviral disease;Grouper iridovirus (GIV)/Grouper iridovirus of Taiwan (TGIV)/Singapore grouper iridovirus (SGIV);I;Spotted coral grouper (Plectropomus maculatus);6
PISCES-V06;Pisces;Virus;Grouper iridoviral disease;Grouper iridovirus (GIV)/Grouper iridovirus of Taiwan (TGIV)/Singapore grouper iridovirus (SGIV);I;Tiger grouper hybrid, Kerapu cantang (Epinephelus fuscoguttatus x E. lanceolatus);6
PISCES-V06;Pisces;Virus;Grouper iridoviral disease;Grouper iridovirus (GIV)/Grouper iridovirus of Taiwan (TGIV)/Singapore grouper iridovirus (SGIV);I;Yellow grouper (Epinephelus awoara);6
PISCES-V07;Pisces;Virus;Infection with epizootic haematopoietic necrosis virus;Epizootic hematopoietic necrosis virus (EHNV);I;Black bullhead (Ameirus melas);6
PISCES-V07;Pisces;Virus;Infection with epizootic haematopoietic necrosis virus;Epizootic hematopoietic necrosis virus (EHNV);I;Macquarie perch (Macquaria australasica);6
PISCES-V07;Pisces;Virus;Infection with epizootic haematopoietic necrosis virus;Epizootic hematopoietic necrosis virus (EHNV);I;Mosquito fish (Gambusia affinis);6
PISCES-V07;Pisces;Virus;Infection with epizootic haematopoietic necrosis virus;Epizootic hematopoietic necrosis virus (EHNV);I;Mountain galaxias (Galaxias olidus);6
PISCES-V07;Pisces;Virus;Infection with epizootic haematopoietic necrosis virus;Epizootic hematopoietic necrosis virus (EHNV);I;Rainbow trout (Oncorhynchus mykiss);6
PISCES-V07;Pisces;Virus;Infection with epizootic haematopoietic necrosis virus;Epizootic hematopoietic necrosis virus (EHNV);I;Redfin perch (Perca fluviatilis);6
PISCES-V07;Pisces;Virus;Infection with epizootic haematopoietic necrosis virus;Epizootic hematopoietic necrosis virus (EHNV);I;Sheatfish (Silurus glanis);6
PISCES-V07;Pisces;Virus;Infection with epizootic haematopoietic necrosis virus;Epizootic hematopoietic necrosis virus (EHNV);I;Silver perch (Bidyanus bidyanus);6
PISCES-V07;Pisces;Virus;Infection with epizootic haematopoietic necrosis virus;Epizootic hematopoietic necrosis virus (EHNV);I;Turbot (Scophthalmus maximus);6
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Asian sea bass (Lates calcarifer);6
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Atlantic cod (Gadus morhua);6
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Atlantic halibut (Hippoglossus hippoglossus);6
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Australian catfish (Tandanus tandanus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Barfin flounder (Verasper moseri);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Barred knifejaw or rock bream (Oplegnathus fasciatus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Brown marbled grouper/Blackspotted grouper (Epinephelus fuscoguttatus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Brown spotted grouper (Epinephelus malabaricus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Chinese catfish (Parasilurus asotus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Cobia (Rachycentron canadum);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Common sole (Solea solea);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Convict surgeonfish (Acanthurus triostegus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Crimson snapper (Lutjanus erythropterus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Dragon grouper (Epinephelus lanceolatus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Dusky grouper (Epinephelus marginatus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;European eel (Anguilla anguilla);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;European sea bass (Dicentrarchus labrax);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Gilthead sea bream (Sparus aurata);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Golden grey mullet (Liza aurata);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Greasy grouper (Epinephelus tauvina);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Grey mullet (Mugil cephalus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Guppy (Poecilia reticulata);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Haddock (Melanogrammus aeglefinus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Humpback grouper (Chromileptes altivelis);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Japanese flounder (Paralichthys olivaceus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Japanese or red tilefish (Branchiostegus japonicus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Japanese puffer fish (Takifugu rubripes);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Japanese sea bass (Lateolabrax japonicus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Kelp grouper (Epinephelus moara);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Mangrove red snapper (Lutjanus argentimaculatus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Milkfish (Chanos chanos);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Narrowstripe cardinalfish (Apogon exostigma);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Nile tilapia (Oreochromis niloticus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Orange-spotted grouper (Epinephelus coioides);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Orbicular batfish (Platax orbicularis);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Pacific bluefin tuna (Thunnus orientalis);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Purplish amberjack (Seriola dumerili);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Red drum (Sciaenops ocellatu);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Red mullet (Mullus barbatus);7
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Red spotted grouper (Epinephelus akaara);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Russian sturgeon (Acipenser gueldenstaedti);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Sevenband grouper (Epinephelus septemfasciatus);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Shi drum (Umbrina cirrosa);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Sleepy cod (Oxyeleotris lineolata);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Snub nose pompano (Trachinotus blochii);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Spotted knifejaw (Oplegnathus punctatus);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Striped jack (Pseudocaranx dentex);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Striped trumpeter (Latris lineata);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Thread-sale filefish (Stephanolepis cirrhifer);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Tilapia (Oreochromis niloticus);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Turbot (Psetta maxima);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;White grouper (Epinephelus aeneus);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;White weakfish (Atractoscion nobilis);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;White weakfish (Sebastes oblongus);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Wolf fish (Anarchichas minor);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Yellow grouper (Epinephelus awoara);8
PISCES-V08;Pisces;Virus;Viral encephalopathy and retinopthy (VER)/Viral nervous necrosis (VNN);Nervous necrosis virus;I;Yellow-wax pompano (Trachinotus falcatus);8
PISCES-V09;Pisces;Virus;Infection with koi herpesvirus;Koi herpesvirus (KHV);I;Common carp (Cyprinus carpio);8
PISCES-V09;Pisces;Virus;Infection with koi herpesvirus;Koi herpesvirus (KHV);I;Crucian carp × Koi carp hybrids;8
PISCES-V09;Pisces;Virus;Infection with koi herpesvirus;Koi herpesvirus (KHV);I;Crucian carp × Common carp;8
PISCES-V09;Pisces;Virus;Infection with koi herpesvirus;Koi herpesvirus (KHV);I;Goldfish (Carassius auratus);8
PISCES-V09;Pisces;Virus;Infection with koi herpesvirus;Koi herpesvirus (KHV);I;Goldfish × Common carp hybrids;8
PISCES-V09;Pisces;Virus;Infection with koi herpesvirus;Koi herpesvirus (KHV);I;Goldfish × Koi carp hybrids;8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Alaska pollock (Theragra chalcogramma);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Atlantic cod (Gadus morhua);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Atlantic halibut (Hippoglossus hippoglossus);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Atlantic herring (Clupea harengus);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Atlantic salmon (Salmo salar);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Blue whiting (Micromesistius poutassou);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Brown trout (Salmo trutta);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Chinook salmon (Oncorhynchus tshawytscha);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Chub mackerel (Scomber japonicus);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Coho salmon (Oncorhynchus kisutch);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Common dab (Limanda limanda);8
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Ebro barbel (Barbus graellsii);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;European sprat (Sprattus sprattus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;European plaice (Pleuronectes platessa);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;European river lamprey (Lampetra fluviatilis);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;European seabass (Dicentrarchus labrax);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Fathead minnow (Pimephales promelas);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;European flounder (Platichthys flesus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Fourbeard rockling (Enchelyopus cimbrius);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Freshwater drum (Aplodinotus grunniens);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Grayling (Thymallus thymallus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Greenland halibut (Reinhardtius hippoglossoides);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Japanese flounder (Paralichthys olivaceus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Lesser argentine (Argentina sphyraena);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Muskellunge (Esox masquinongy);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;North pacific hake (Merluccius productus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Norway pout (Trisopterus esmarkii);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Oncorhynchus mykiss × Oncorhynchus kisutch;9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Oncorhynchus mykiss × Salvelinus alpinus triploid;9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Oncorhynchus mykiss × Salvelinus fontinalis;9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Oncorhynchus mykiss × Salvelinus namaycush;9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Oncorhynchus mykiss × Oncorhynchus kisutch triploid;9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Pacific herring (Clupea pallasii);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Poor cod (Trisopterus minutus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Rainbow trout (Oncorhynchus mykiss);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Round goby (Neogobius melanostomus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Sand eel (Ammodytes spp.);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Sand goby (Pomatoschistus minutus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Shiner perch (Cymatogaster aggregata);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;South american pilchard (Sardinops sagax);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Surf smelt (Hypomesus pretiosus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Three-spined stickleback (Gasterosteus aculeatus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Yellowback seabream (Dentex tumifrons);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Turbot (Scophthalmus maximus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Whitefish (Coregonus spp.);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Whiting (Merlangius merlangus);9
PISCES-V10;Pisces;Virus;Infection with viral haemorrhagic septicaemia virus;Viral haemorrhagic septicemia virus (VHSV);I;Yellow Perch (Perca flavescens);10
PISCES-V11;Pisces;Virus;Infection with HPR-deleted or HPR0 infectious salmon anaemia virus;Highly polymorphic region (HPR)-deleted ISAV (HPR-deleted ISAV);I;Atlantic salmon (Salmo salar);10
PISCES-V11;Pisces;Virus;Infection with HPR-deleted or HPR0 infectious salmon anaemia virus;Highly polymorphic region (HPR)-deleted ISAV (HPR-deleted ISAV);I;Brown trout (Salmo trutta);10
PISCES-V11;Pisces;Virus;Infection with HPR-deleted or HPR0 infectious salmon anaemia virus;Highly polymorphic region (HPR)-deleted ISAV (HPR-deleted ISAV);I;Rainbow trout (Oncorhynchus mykiss);10
PISCES-V12;Pisces;Virus;Infection with salmonid alphavirus;Salmonid alphavirus (SAV);I;Arctic charr (Salvelinus alpinus);10
PISCES-V12;Pisces;Virus;Infection with salmonid alphavirus;Salmonid alphavirus (SAV);I;Atlantic salmon (Salmo salar);10
PISCES-V12;Pisces;Virus;Infection with salmonid alphavirus;Salmonid alphavirus (SAV);I;Brown trout (Salmo trutta);10
PISCES-V12;Pisces;Virus;Infection with salmonid alphavirus;Salmonid alphavirus (SAV);I;Common dab (Limanda limanda);10
PISCES-V12;Pisces;Virus;Infection with salmonid alphavirus;Salmonid alphavirus (SAV);I;Rainbow trout (Oncorhynchus mykiss);10
PISCES-V13;Pisces;Virus;Infection with tilapia lake virus;Tilapia lake virus (TiLV);I;Blue tilapia (Oreochromis aureus);10
PISCES-V13;Pisces;Virus;Infection with tilapia lake virus;Tilapia lake virus (TiLV);I;Gourami (Osphronemus goramy);10
PISCES-V13;Pisces;Virus;Infection with tilapia lake virus;Tilapia lake virus (TiLV);I;Hybrid tilapia (Oreochromis niloticus x Oreochromis aureus);10
PISCES-V13;Pisces;Virus;Infection with tilapia lake virus;Tilapia lake virus (TiLV);I;Mango tilapia (Sarotherodon galilaeus);10
PISCES-V13;Pisces;Virus;Infection with tilapia lake virus;Tilapia lake virus (TiLV);I;Nile tilapia (Oreochromis niloticus);10
PISCES-V13;Pisces;Virus;Infection with tilapia lake virus;Tilapia lake virus (TiLV);I;Red tilapia (Oreochromis sp.);10
PISCES-V13;Pisces;Virus;Infection with tilapia lake virus;Tilapia lake virus (TiLV);I;Redbelly tilapia (Tilapia zillii);10
PISCES-V13;Pisces;Virus;Infection with tilapia lake virus;Tilapia lake virus (TiLV);I;River barb (Barbonymus schwanenfeldii);10
PISCES-V13;Pisces;Virus;Infection with tilapia lake virus;Tilapia lake virus (TiLV);I;Wild tilapia (Tristamellasimonis intermedia);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;African catfish (Clarias gariepinus);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Amberjack (Seriola sp.);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Blue catfish (Ictalurus furcatus);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Blue spot mullet (Valamugil sehel);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Brown bullhead (Ictalurus nebulosus);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Catfish/walking catfish (Clarias batrachus);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Chanel catfish (Ictalurus punctatus);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Danio (Danio devario);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Eel (Anguilla sp.);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Flounder (Paralichthys sp.);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Gold fish (Carrasius auratus);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Green knifefish (Eigemannia virens);10
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Jambal catfish (Pangasius djambal);11
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Nile tilapia (Oreochromis niloticus);11
PISCES-B01;Pisces;Bakteri;Enteric septicaemia of catfish (ESC);Edwardsiella ictaluri;II;Striped catfish (Pangasianodon hypopthalmus);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Atlantic cod (Gadus morhua);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Blue devil/Caerulian damsel (Pomancentrus caeruleus);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Brook trout (Salvelinus fontinalis);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Brown trout (Salmo trutta);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Bullhead (Cottus gobio);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Catfish (Clarias sp);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Common carp (Cyprinus carpio);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Eel (Anguilla spp.);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Giant gouramy (Osphronemus goramy);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Gilthead seabream (Sparus aurata);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Goldfish (Carassius auratus);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Nile tilapia (Oreochromis niloticus);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Pacific Halibut (Hippoglossus stenolepis);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Northern Pike (Esox lucius);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Rainbow Trout (Oncorhynchus mykiss);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Salmon (Salmonidae);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Scrawled Butterflyfish (Chaetodon meyeri);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Shortjaw Cisco (Coregonus zenithicus);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Spotted Minnows (Galaxiidae);11
PISCES-B02;Pisces;Bakteri;Furunculosis/Carp erytrodermatitis;Aeromonas salmonicida;II;Turbot (Scophthalmus maximus);11
PISCES-B03A;Pisces;Bakteri;Streptococciasis;Streptococcus iniae;II;Eel (Anguilla spp.);11
PISCES-B03A;Pisces;Bakteri;Streptococciasis;Streptococcus iniae;II;Grouper (Cromileptes altivelis);11
PISCES-B03A;Pisces;Bakteri;Streptococciasis;Streptococcus iniae;II;Nila (Oreochromis niloticus);11
PISCES-B03A;Pisces;Bakteri;Streptococciasis;Streptococcus iniae;II;Rainbow trout (Oncorhynchus mykiss);11
PISCES-B03A;Pisces;Bakteri;Streptococciasis;Streptococcus iniae;II;Yellow tail (Seriola qunqueradiata);11
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Chinook salmon (Oncorhynchus tshawytscha);11
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Hybrid stripedbass (Ictalurus melas);11
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Nile tilapia (Oreochromis niloticus);11
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Mullet (Liza klunzingeri);11
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Rainbrow trout (Oncorhynchus mykiss);11
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Barcoo grunter (Scortum barcoo);11
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Rosy barb (Puntius conchonus);12
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Sea bream (Sparus auratus);12
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Sutchi catfish (Pangasius hypophthalmus);12
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Yellow bullhead (Ictalurus natalis);12
PISCES-B03B;Pisces;Bakteri;Streptococciasis;Streptococcus agalactiae;II;Zebra danio (Danio rerio);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Atlantic salmon (Salmo salar);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Brook trout (Salvelinus fontinalis);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Channel catfish (Ictalurus punctatus);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Chinook salmon (Oncorhynchus tshawytscha);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Common carp (Cyprinus carpio);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Eel (Anguilla anguilla);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Gold fish (Carassius auratus);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Jelawat (Leptobarbus hoevenii);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Perch (Perca fluviatilis);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Rainbow trout (Oncorhynchus mykiss);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Salmon (Salmonidae);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Sea bass (Lates calcarifer);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Sole (Solea solea);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Sturgeon (Acipenser baeri);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Tilapias (Oreochromis niloticus);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Turbot (Scophthalmus maximus);12
PISCES-B04;Pisces;Bakteri;Enteric red mouth disease (ERM);Yersinia ruckeri;II;Walking catfish (Clarias batrachus);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Atlantic salmon (Salmo salar);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Bartail flathead (Platycephalus indicus);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Brook trout (Salvelinus fontinalis);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Brown trout (Salmo trutta);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Fathead minnow (Pimephales promelas);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Greenling (Hexagrammos otakii);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Pacific herring (Clupea pallasii);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Sablefish (Anoplopoma fimbria);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Salmonidae chinook (Onchorhynchus tshawytscha);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Salmonidae coho (Onchorhynchus kisutch);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Salmonidae chun (Onchorhynchus sp.);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Salmonidae shock eye (Onchorhynchus nerka);12
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Salmonidae pink (Onchorhynchus gorbuscha);13
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Salmonidae cherry (Onchorhynchus roasou);13
PISCES-B05;Pisces;Bakteri;Bacterial kidney disease (BKD);Renibacterium salmoninarum;II;Shiner perch (Cymatogaster aggregata);13
PISCES-P01;Pisces;Parasit;Infection with Gyrodactylus salaris;Gyrodactylus salaris;I;Arctic charr (Salvelinus alpinus);13
PISCES-P01;Pisces;Parasit;Infection with Gyrodactylus salaris;Gyrodactylus salaris;I;Atlantic salmon (Salmo salar);13
PISCES-P01;Pisces;Parasit;Infection with Gyrodactylus salaris;Gyrodactylus salaris;I;Brook trout (Salvelinus fontinalis);13
PISCES-P01;Pisces;Parasit;Infection with Gyrodactylus salaris;Gyrodactylus salaris;I;Brown trout (Salmo trutta);13
PISCES-P01;Pisces;Parasit;Infection with Gyrodactylus salaris;Gyrodactylus salaris;I;Grayling (Thymallus thymallus);13
PISCES-P01;Pisces;Parasit;Infection with Gyrodactylus salaris;Gyrodactylus salaris;I;North american lake trout (Salvelinus namaycush);13
PISCES-P01;Pisces;Parasit;Infection with Gyrodactylus salaris;Gyrodactylus salaris;I;Rainbow trout (Oncorhynchus mykiss);13
PISCES-P02;Pisces;Parasit;Whirling disease;Myxobolus cerebralis;I;Koi (Cyprinus carpio koi);13
PISCES-P02;Pisces;Parasit;Whirling disease;Myxobolus cerebralis;I;Koki (Carrasius auratus);13
PISCES-P02;Pisces;Parasit;Whirling disease;Myxobolus cerebralis;I;Lake trout (Salvelinus namaycush);13
PISCES-P02;Pisces;Parasit;Whirling disease;Myxobolus cerebralis;I;Rainbow trout (Oncorhynchus mykiss);13
PISCES-P02;Pisces;Parasit;Whirling disease;Myxobolus cerebralis;I;Salmonidae (Salmon, Trout);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;African butter catfish (Schilbe mystus);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;African pike (Hepsetus odoe);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;American shad (Alosa sapidissima);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Atlantic menhaden (Brevoortia tyrannus);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Australian bass (Macquaria novemaculeata);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Ayu sweetfish (Plecoglossus altivelis);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Banded tilapia (Tilapia sparrmanii);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Barcoo grunter (Scortum barcoo);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Bar-eyed goby (Glossogobius giuris);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Barramundi or sea bass (Lates calcarifer);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Black bream (Acanthopagrus berda);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Black bullhead (Ameiurus melas);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Black drum (Pogonias cromis);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Blotched snakehead (Channa maculate);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Bluegill (Lepomis macrochirus);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Blunt-toothed african catfish (Clarias ngamensis);13
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Bony bream (Nematalosa erebi);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Brown bullhead (Ameiurus nebulosus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Bulldog (Marcusenius macrolepidotus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Catla (Catla catla);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Ceylon snakehead (Channa orientalis);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Chanda perch (Ambassis agassiz);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Channel catfish (Ictalurus punctatus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Churchill (Petrocephalus catostoma);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Climbing perch (Anabas testudineus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Dashtail barb (Barbus poechii);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Drums or croakers (Bairdiella chrysoura);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Dusky flathead (Platycephalus fuscus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Dusky tripletooth goby (Tridentiger obscures obscures);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Dwarf gourami (Colisa lalia);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Flathead grey mullet (Mugil cephalus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Flying barb (Esomus sp.);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Fork-tailed catfish (Arius sp.);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Freshwater cod (Maccullochela ikei);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Giant gourami (Osphronemus goramy);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Giant snakehead (Channa micropeltes);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Goby (Glossogobius sp.);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Golden perch (Macquaria ambigua);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Goldfish (Carassius auratus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Great snakehead fish (Channa marulius);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Green bream (Sargochromis codringtonii);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Greenhead tilapia (Oreochromis machrochir);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;hybrid (Channa maculata x Channa argus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Keti-bangladeshi (Rohtee sp.);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Kissing gourami (Helostoma temmincki);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Largemouth black bass (Micropterus salmoides);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Long tom (Strongylura kreffti);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Longbeard barb (Barbus unitaeniatus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Mangrove jack (Lutjanus argentimaculatus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Marble goby (Oxyeleotris marmoratus);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Mouth almighty (Glossamia aprion);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Mrigal carp (Cirrhinus mrigala);14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;"Mullets (Mugil spp.; Liza spp.)";14
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Murray cod (Macchullochella peelii);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Narrow banded sole (Aseraggodes macleayanus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Nursery fish (Kurtus gulliveri);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Ocellated Snakehead (Channa pleurophthalmus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Pinkeye mullet (Myxus petard);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Pink bream (Sargochromis giardi);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Pool barb (Puntius sophore);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Primitive acher fish (Toxotes lorentzi);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Rainbow bream (Sargochromis carlottae);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Rainbow fish (Melanotaenia splendida);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Rainbow trout (Oncorhynchus mykiss);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Redbreast tilapia (Tilapia rendalli);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Red-eye labeo (Labeo cylindricus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Rohu (Labeo rohita);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Sand whiting (Sillago ciliata);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Saratoga (Scleropages jardini);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Sharptooth african catfish (Clarias gariepinus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Sheepshead (Archosargus probatocephalus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Silver barb (Puntius gonionotus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Silver catfish (Schilbe intermedius);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Silver perch (Bidyanus bidyanus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Sharptooth tetra (Micralestes acutidens);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Sleepy cod (Oxyeleotris lineolatus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Snakeskin gourami (Trichogaster pectoralis);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Spangled perch (Leiopotherapon unicolor);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Spiny turbot (Psettodes sp.);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Spotbanded scat scat (Selenotoca multifasciata);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Spotted archerfish (Toxotes chatareus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Spotted scat (Scatophagus argus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Spotted snakehead (Channa punctatus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Straightfin barb (Barbus peludinosus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Striped grunter (Amniataba percoides);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Striped robber (Brycinus lateralis);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Striped snakehead (Channa striatus);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Swamp eel (Fluta alba);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Thamalakane barb (Barbus thamalakanensis);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Therapon (Therapon sp.);15
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Thinface largemouth (Serranochromis angusticeps);16
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Three-spot gourami (Trichogaster trichopterus);16
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Three-spoted tilapia (Oreochromis andersoni);16
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Tigerfish (Hydrocynus vittatus);16
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Upper zambezi labeo (Labeo lunatus);16
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Walking catfish (Clarias batrachus);16
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Wells catfish (Silurus glanis);16
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;White mullet (Mugil curema);16
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Yellowfin sea bream (Acanthopagrus australis);16
PISCES-J01;Pisces;Jamur;Infection with Aphanomyces invadans (epizootic ulcerative syndrome);Aphanomyces invadans;I;Yellow-belly bream (Serranochromis robustus);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Argentine stiletto shrimp (Artemesia longinaruis);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Blue shrimp (Penaeus stylirostris);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Cuata swimcrab (Callinectes arcuatus);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Giant river prawn (Macrobranchium rosenbergii);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Giant tiger prawn (Penaeus monodon);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Green Tiger Prawn (Penaeus semisulcatus);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Japanese Shore Crab (Hemigrapsus penicillatus);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Kuruma prawn (Penaeus japonicus);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Northern Pink Shrimp (Penaeus duorarum);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Northern White Shrimp (Penaeus setiferus);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Western White Shrimp (Penaeus occidentalis);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Whiteleg Shrimp (Litopenaeus vannamei);16
CRUST-V01;Crustacea;Virus;Infection with infectious hypodermal and haematopoietic necrosis virus;Infectious hypodermal and haematopoietic necrosis virus (IHHNV);I;Yellowleg Shrimp (Penaeus californiensis);16
CRUST-V02;Crustacea;Virus;Infection with yellow head virus genotype 1;Yellow head virus (YHV);I;Blue shrimp (Penaeus stylirostris);16
CRUST-V02;Crustacea;Virus;Infection with yellow head virus genotype 1;Yellow head virus (YHV);I;Daggerblade grass shrimp (Palaemonetes pugio);16
CRUST-V02;Crustacea;Virus;Infection with yellow head virus genotype 1;Yellow head virus (YHV);I;Giant tiger prawn (Penaeus monodon);16
CRUST-V02;Crustacea;Virus;Infection with yellow head virus genotype 1;Yellow head virus (YHV);I;Jinga shrimp (Metapenaeus affinis);16
CRUST-V02;Crustacea;Virus;Infection with yellow head virus genotype 1;Yellow head virus (YHV);I;Whiteleg shrimp (Litopenaeus vannamei);16
CRUST-V03;Crustacea;Virus;Infection with Taura syndrome virus;Taura syndrome virus (TSV);I;Blue shrimp (Penaeus stylirostris);16
CRUST-V03;Crustacea;Virus;Infection with Taura syndrome virus;Taura syndrome virus (TSV);I;Giant tiger prawn (Penaeus monodon);16
CRUST-V03;Crustacea;Virus;Infection with Taura syndrome virus;Taura syndrome virus (TSV);I;Greasyback shrimp (Metapenaeus ensis);16
CRUST-V03;Crustacea;Virus;Infection with Taura syndrome virus;Taura syndrome virus (TSV);I;Northern brown shrimp (Penaeus aztecus);16
CRUST-V03;Crustacea;Virus;Infection with Taura syndrome virus;Taura syndrome virus (TSV);I;Northern white shrimp (Penaeus setiferus);17
CRUST-V03;Crustacea;Virus;Infection with Taura syndrome virus;Taura syndrome virus (TSV);I;Whiteleg shrimp (Litopenaeus vannamei);17
CRUST-V04;Crustacea;Virus;Infection with white spot syndrome virus;White spot syndrome virus (WSSV);I;Kelompok Crustacea perairan khususnya Decapoda (Udang, Kepiting, Crayfish, Lobster) yang hidup di laut, payau dan air tawar;17
CRUST-V04;Crustacea;Virus;Infection with white spot syndrome virus;White spot syndrome virus (WSSV);I;Polychaetes;17
CRUST-V05;Crustacea;Virus;Infection with Macrobrachium rosenbergii nodavirus (white tail disease);Macrobrachium rosenbergii nodavirus (MrNV), MrNV (primary) and extra small virus (XSV) (associate);I;Giant river prawn (Macrobrachium rosenbergii);17
CRUST-V06;Crustacea;Virus;Infection with infectious myonecrosis virus;Infectious myonecrosis virus (IMNV);I;Brown tiger prawn (Penaeus esculentus);17
CRUST-V06;Crustacea;Virus;Infection with infectious myonecrosis virus;Infectious myonecrosis virus (IMNV);I;Banana prawn (Fenneropenaeus merguiensis);17
CRUST-V06;Crustacea;Virus;Infection with infectious myonecrosis virus;Infectious myonecrosis virus (IMNV);I;Whiteleg shrimp (Litopenaeus vannamei);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Chinese white shrimp (Penaeus chinensis);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Giant river prawn (Macrobrachium rosenbergii);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Giant tiger prawn (Penaeus monodon);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Japanese flounder (Paralichthys olivaceus);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Kuruma prawn (Marsupenaeus japonicus);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Large yellow croaker (Larimichthys crocea);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Mugilogobius abei;17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Ridgetail prawn (Palaemon carinicauda);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Sea cucumber (Apostichopus japonicus);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Whiteleg shrimp (Litopenaeus vannamei);17
CRUST-V07;Crustacea;Virus;Viral covert mortality disease (VCMD) of shrimp atau Infection with covert mortality nodavirus;Covert mortality nodavirus (CMNV);I;Zebrafish (Danio rerio);17
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Chinese mitten crab (Eriocheir sinensis);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Chinese white shrimp (Fenneropenaeus chinensis);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Fleshy prawn (Penaeus chinensis);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Freshwater prawn (Macrobrachium superbum);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Giant river/freshwater prawn (Macrobrachium rosenbergii);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Giant tiger prawn/Black tiger shrimp (Penaeus monodon);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Kuruma shrimp (Penaeus japonicus);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Oriental river prawn (Macrobrachium nipponense);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Red claw Crayfish (Cherax quadricarinatus);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Red swamp Crayfish (Procambarus clarkii);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Ridgetail white prawn (Exopalaemon carinicauda);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Striped shore crab (Pachygrapsus crassipes);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Swimming crab (Portunus trituberculatus);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Water fleas (Order cladocera);18
CRUST-V08;Crustacea;Virus;Infection with decapod iridescent virus 1;Decapod iridescent virus - 1 (DIV-1);I;Whiteleg shrimp/Pacific white shrimp (Litopenaeus vannamei);18
CRUST-B01;Crustacea;Bakteri;Acute hepatopancreatic necrosis disease;Vibrio parahaemolyticus (Vp AHPND);I;Fleshy prawn (Penaeus chinensis);18
CRUST-B01;Crustacea;Bakteri;Acute hepatopancreatic necrosis disease;Vibrio parahaemolyticus (Vp AHPND);I;Giant tiger prawn (Penaeus monodon);18
CRUST-B01;Crustacea;Bakteri;Acute hepatopancreatic necrosis disease;Vibrio parahaemolyticus (Vp AHPND);I;Kuruma prawn (Penaeus japonicus);18
CRUST-B01;Crustacea;Bakteri;Acute hepatopancreatic necrosis disease;Vibrio parahaemolyticus (Vp AHPND);I;Whiteleg shrimp (Litopenaeus vannamei);18
CRUST-B01;Crustacea;Bakteri;Acute hepatopancreatic necrosis disease;Vibrio parahaemolyticus (Vp AHPND);I;Polychaetes;18
CRUST-B02;Crustacea;Bakteri;Infection with Hepatobacter penaei (necrotising hepatopancreatitis);Hepatobacter penaei;I;Whiteleg shrimp (Litopenaeus vannamei);18
CRUST-P01;Crustacea;Parasit;Hepatopancreatic microsporidiosis caused by Enterocytozoon hepatopenaei;Enterocytozoon hepatopenaei;I;Giant tiger prawn/ Black tiger shrimp (Penaeus monodon);18
CRUST-P01;Crustacea;Parasit;Hepatopancreatic microsporidiosis caused by Enterocytozoon hepatopenaei;Enterocytozoon hepatopenaei;I;Kuruma prawn (Marsupenaeus japonicus);18
CRUST-P01;Crustacea;Parasit;Hepatopancreatic microsporidiosis caused by Enterocytozoon hepatopenaei;Enterocytozoon hepatopenaei;I;Whiteleg shrimp (Litopenaeus vannamei);18
CRUST-P01;Crustacea;Parasit;Hepatopancreatic microsporidiosis caused by Enterocytozoon hepatopenaei;Enterocytozoon hepatopenaei;I;Polychaetes;18
CRUST-J01;Crustacea;Jamur;Infection with Aphanomyces astaci (crayfish plague);Aphanomyces astaci;I;Chinese mitten crab (Eriocheir sinensis);19
CRUST-J01;Crustacea;Jamur;Infection with Aphanomyces astaci (crayfish plague);Aphanomyces astaci;I;Crayfish congener (Orconectes spp.);19
CRUST-J01;Crustacea;Jamur;Infection with Aphanomyces astaci (crayfish plague);Aphanomyces astaci;I;Louisiana swamp crayfish (Procambarus clarkii);19
CRUST-J01;Crustacea;Jamur;Infection with Aphanomyces astaci (crayfish plague);Aphanomyces astaci;I;Noble crayfish (Astacus astacus);19
CRUST-J01;Crustacea;Jamur;Infection with Aphanomyces astaci (crayfish plague);Aphanomyces astaci;I;Signal crayfish (Pacifastacus leniusculus);19
CRUST-J01;Crustacea;Jamur;Infection with Aphanomyces astaci (crayfish plague);Aphanomyces astaci;I;Slender clawed/Turkish crayfish (Astacus leptodactylus);19
CRUST-J01;Crustacea;Jamur;Infection with Aphanomyces astaci (crayfish plague);Aphanomyces astaci;I;White clawed crayfish (Austropotamobius pallipes);19
MOLUS-V01;Molusca;Virus;Infection with abalone herpesvirus;Abalone herpesvirus (AbHV);I;Abalone (Haliotis diversicolor);19
MOLUS-V01;Molusca;Virus;Infection with abalone herpesvirus;Abalone herpesvirus (AbHV);I;Blacklip abalone (Haliotis rubra);19
MOLUS-V01;Molusca;Virus;Infection with abalone herpesvirus;Abalone herpesvirus (AbHV);I;Greenlip abalone (Haliotis laevigata);19
MOLUS-V01;Molusca;Virus;Infection with abalone herpesvirus;Abalone herpesvirus (AbHV);I;Haliotis aevigata × Haliotis rubra diversicolor;19
MOLUS-V02;Molusca;Virus;Infection with ostreid herpesvirus 1 microvariants;Osterid herpersvirus-1 microvariants (OsHV-1 microvariants);I;Pacific cupped oysters (Crassostrea gigas);19
MOLUS-V02;Molusca;Virus;Infection with ostreid herpesvirus 1 microvariants;Osterid herpersvirus-1 microvariants (OsHV-1 microvariants);I;Portuguese oyster (Crassostrea angulata);19
MOLUS-B01;Molusca;Bakteri;Infections with Xenohaliotis californiensis;Xenohaliotis californiensis;I;Black abalone (Haliostis cracherodii);19
MOLUS-B01;Molusca;Bakteri;Infections with Xenohaliotis californiensis;Xenohaliotis californiensis;I;European abalone (Haliostis tuberculata);19
MOLUS-B01;Molusca;Bakteri;Infections with Xenohaliotis californiensis;Xenohaliotis californiensis;I;Flat abalone (Haliostis wallalensis);19
MOLUS-B01;Molusca;Bakteri;Infections with Xenohaliotis californiensis;Xenohaliotis californiensis;I;Green abalone (Haliostis fulgens);19
MOLUS-B01;Molusca;Bakteri;Infections with Xenohaliotis californiensis;Xenohaliotis californiensis;I;Japanese abalone (Haliostis discus);19
MOLUS-B01;Molusca;Bakteri;Infections with Xenohaliotis californiensis;Xenohaliotis californiensis;I;Pink abalone (Haliostis corrugata);19
MOLUS-B01;Molusca;Bakteri;Infections with Xenohaliotis californiensis;Xenohaliotis californiensis;I;Red abalone (Haliostis rufescens);19
MOLUS-B01;Molusca;Bakteri;Infections with Xenohaliotis californiensis;Xenohaliotis californiensis;I;White abalone (Haliostis sorenseni);19
MOLUS-B01;Molusca;Bakteri;Infections with Xenohaliotis californiensis;Xenohaliotis californiensis;I;Variously coloured abalone (Haliostis diversicolor);19
MOLUS-P01;Molusca;Parasit;Infection with Bonamia exitiosa;Bonamia exitiosa;I;Chilean oyster (Ostrea chilensis);19
MOLUS-P01;Molusca;Parasit;Infection with Bonamia exitiosa;Bonamia exitiosa;I;Dwarf oyster (Ostrea stentina);19
MOLUS-P01;Molusca;Parasit;Infection with Bonamia exitiosa;Bonamia exitiosa;I;European flat oyster (Ostrea edulis);19
MOLUS-P01;Molusca;Parasit;Infection with Bonamia exitiosa;Bonamia exitiosa;I;Southern mud oyster (Ostrea angasi);19
MOLUS-P02;Molusca;Parasit;Infection with Bonamia ostreae;Bonamia ostreae;I;Argentinian flat oyster (Ostrea puelchana);19
MOLUS-P02;Molusca;Parasit;Infection with Bonamia ostreae;Bonamia ostreae;I;Chilean oyster (Ostrea chilensis);19
MOLUS-P02;Molusca;Parasit;Infection with Bonamia ostreae;Bonamia ostreae;I;European flat oysters (Ostrea edulis);20
MOLUS-P02;Molusca;Parasit;Infection with Bonamia ostreae;Bonamia ostreae;I;Southern mud oyster (Ostrea angasi);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;American oyster (Crassostrea virginica);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Argentinian flat oyster (Ostrea puelchana);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Asiatic oyster (Ostrea denselamellosa);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Axe head mussel (Xenostrobus securis);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Banded carpet shell (Tapes rhomboides);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Blacklip abalone (Haliotis rubra);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Blue mussel (Mytilus edulis);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Common cockle (Cerastoderma edule);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Copepode (Paracartia grani);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Dwarf oyster (Ostrea stentina);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;European flat oyster (Ostrea edulis);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Grooved carpet shell (Ruditapes decussatus);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Grooved razor shell (Solen marginatus);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Jackknife clam (Ensis minor);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Japanese carpet shell (Ruditapes philippinarum);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Mediterranean mussel (Mytilus galloprovincialis);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;New zealand dredge oyster (Ostrea chilensis);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Razor clam (Ensis siliqua);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Small carpet clam (Tapes pullastra);20
MOLUS-P03;Molusca;Parasit;Infection with Marteilia refringens;Marteilia refringens;I;Southern mud oyster (Ostrea angasi);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Akoya pearl oyster (Pinctada martensii);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Black-lip abalone (Haliotis rubra);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Black-lip pearl oyster (Pinctada margaritifera);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Boring clam (Tridacna crocea);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Grooved carpet shell (Ruditapes decussatus);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Green-lip abalone (Haliostris laevigata);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Japanese cockle (Ruditapes Philippinarum);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Japanese pearl oyster (Pinctada fucata);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Jedo venus (Protothaca jedoensis);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Kumamoto oyster (Crassostrea sikamea);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Mud ark (Anadara trapezia);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;New zealand cockle (Austrovenus stutchburyi);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Small giant clam (Tridacna maxima);20
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Suminoe oyster (Crassostrea ariakensis);21
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Staircase abalone (Haliotis scalaris);21
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Venerid commercial clam (Pitar rostrata);21
MOLUS-P04;Molusca;Parasit;Infection with Perkinsus olseni;Perkinsus olseni;I;Whirling abalone (Haliotis cyclobates);21
MOLUS-P05;Molusca;Parasit;Infection with Perkinsus marinus;Perkinsus marinus;I;American oyster (Crassostrea virginica);21
MOLUS-P05;Molusca;Parasit;Infection with Perkinsus marinus;Perkinsus marinus;I;Baltic macoma (Macoma balthica);21
MOLUS-P05;Molusca;Parasit;Infection with Perkinsus marinus;Perkinsus marinus;I;Cortez oyster (Crassostrea corteziensis);21
MOLUS-P05;Molusca;Parasit;Infection with Perkinsus marinus;Perkinsus marinus;I;Mangrove oyster (Crassostrea rhizophorae);21
MOLUS-P05;Molusca;Parasit;Infection with Perkinsus marinus;Perkinsus marinus;I;Pacific oyster (Crassostrea gigas);21
MOLUS-P05;Molusca;Parasit;Infection with Perkinsus marinus;Perkinsus marinus;I;Softshell clam (Mya arenaria);21
MOLUS-P05;Molusca;Parasit;Infection with Perkinsus marinus;Perkinsus marinus;I;Suminoe oyster (Crassostrea ariakensis);21
MOLUS-P06;Molusca;Parasit;SSO disease (Seaside organism);Haplosporidium costale;I;Eastern Oyster (Crassostrea virginca);21
MOLUS-P06;Molusca;Parasit;SSO disease (Seaside organism);Haplosporidium costale;I;Pacific Oysters (Crassostrea gigas);21
MOLUS-P07;Molusca;Parasit;MSX disease (Multinucleate sphere X);Haplosporidium nelsoni;I;Eastern oyster (Crassostrea virginca);21
MOLUS-P07;Molusca;Parasit;MSX disease (Multinucleate sphere X);Haplosporidium nelsoni;I;Pacific oysters (Crassostrea gigas);21
AMPHI-V01A;Amphibia;Virus;Infection with Ranavirus species;Bohle iridovirus (BIV);I;Burrowing frog (Limnodynastes ornatus);21
AMPHI-V01A;Amphibia;Virus;Infection with Ranavirus species;Bohle iridovirus (BIV);I;Cane toad (Rhinella marina);21
AMPHI-V01A;Amphibia;Virus;Infection with Ranavirus species;Bohle iridovirus (BIV);I;Eastern water dragons (Intellagama lesueurii lesueurii);21
AMPHI-V01B;Amphibia;Virus;Infection with Ranavirus species;Ambystoma tigrinum virus (ATV) Syn. Regina ranavirus;I;Semua katak dari Ordo Anura;21
AMPHI-V01B;Amphibia;Virus;Infection with Ranavirus species;Ambystoma tigrinum virus (ATV) Syn. Regina ranavirus;I;Semua salamander dari Ordo Caudata;21
AMPHI-J01;Amphibia;Jamur;Infection with Batrachochytrium dendrobatidis;Batrachochytrium dendrobatidis;I;Semua katak dari Ordo Anura;21
AMPHI-J01;Amphibia;Jamur;Infection with Batrachochytrium dendrobatidis;Batrachochytrium dendrobatidis;I;Semua salamander dari Ordo Caudata;21
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Alpine newt (Ichthyosaura alpestris);21
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Blue-tailed Fire-bellied newt (Cynops cyanurus);21
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Eastern newt (Nothophthalmus viridescens);21
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Fire salamander (Salamandra salamandra);21
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;French cave salamander (Hydromantes strinatii);21
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Italian newt (Lissotriton italicus);22
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Japanese fire-Bellied newt (Cynops pyrrhogaster);22
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Northern spectacle salamander (Salamandrina perspicillata);22
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Rough-skinned newt (Taricha granulosa);22
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Sardinian brook salamander (Euproctus platycephalus);22
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Spanish ribbed newt (Pleurodeles waltl);22
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Tam dao salamander (Paramesotriton deloustali);22
AMPHI-J02;Amphibia;Jamur;Infection with Batrachochytrium salamandrivorans;Batrachochytrium salamandrivorans;I;Yellow spotted newt (Neurergus crocatus);22
`;

/* =========================================================
 * Pembaca otomatis CSV -> mengubah HPIK_CSV menjadi HPIK_DATA
 * (Jangan ubah bagian di bawah ini)
 * ========================================================= */
function pisahKolomCSV(baris) {
  const kolom = [];
  let isi = '';
  let dalamKutip = false;

  for (let i = 0; i < baris.length; i++) {
    const ch = baris[i];
    if (ch === '"') {
      if (dalamKutip && baris[i + 1] === '"') {
        isi += '"';
        i++;
      } else {
        dalamKutip = !dalamKutip;
      }
    } else if (ch === ';' && !dalamKutip) {
      kolom.push(isi.trim());
      isi = '';
    } else {
      isi += ch;
    }
  }
  kolom.push(isi.trim());
  return kolom;
}

function muatDataHPIK(teksCSV) {
  const peta = new Map();
  const daftarBaris = teksCSV.replace(/\r\n/g, '\n').split('\n');

  daftarBaris.forEach((barisMentah) => {
    const baris = barisMentah.trim();
    if (!baris) return;

    const kolom = pisahKolomCSV(baris);
    if (kolom[0].toLowerCase() === 'id' || kolom.length < 7) return;

    const [id, kelompok, jenis, penyakit, organisme, golongan, inang, halaman = ''] = kolom;

    if (!peta.has(id)) {
      peta.set(id, {
        id,
        kelompok,
        jenis,
        penyakit,
        organisme,
        golongan: golongan.toUpperCase(),
        inang: [],
        halaman: []
      });
    }

    const data = peta.get(id);
    if (inang && !data.inang.includes(inang)) {
      data.inang.push(inang);
    }
    if (halaman && !data.halaman.includes(halaman)) {
      data.halaman.push(halaman);
    }
  });

  return Array.from(peta.values());
}

const HPIK_DATA = muatDataHPIK(HPIK_CSV);
console.log(`Data HPIK berhasil dimuat: ${HPIK_DATA.length} jenis penyakit/organisme.`);