/* data-hs.js — pembaca katalog HS tanpa tingkatan risiko */

const HS_CSV = `
no;kode;uraian;keterangan;halaman
1;0106.12.10;Paus, lumba-lumba dan porpoise (ordo Cetacea), manate dan dugong (ordo Sirenia) — hidup;;17
2;0106.12.20;Anjing laut, singa laut dan beruang laut;;17
3;0106.20.00;Binatang melata termasuk ular dan penyu;Exception — Hanya binatang melata yang sebagian atau seluruh daur hidupnya di air;17
4;0208.40;Daging dan sisanya yang dapat dimakan dari mamalia laut pada subpos 0208.40 — segar, dingin atau beku;;17
5;0208.40.10;Daging dan sisanya yang dapat dimakan dari paus, lumba-lumba, porpoise, manate dan dugong — segar, dingin atau beku;;17
;0208.40.90;Daging dan sisanya yang dapat dimakan dari mamalia laut lainnya pada subpos 0208.40 — segar, dingin atau beku;;18
6;0208.50.00;Daging dari binatang melata termasuk ular dan penyu;Exception — Cakupan pada tabel: buaya, labi-labi, penyu, biawak dan kura-kura yang sebagian atau seluruh daur hidupnya di air;18
7;0208.90.10;Kaki kodok;;18
8;0208.90.90;Daging atau sisanya yang dapat dimakan dari binatang lain;Exception — Hanya daging atau sisanya dari binatang yang hidup di air dalam keadaan segar, dingin atau beku;18
9;0210.92.10;Daging mamalia laut yang diasinkan, dikeringkan atau diasapi;;18
10;0210.92.90;Daging mamalia laut lainnya yang diasinkan, dikeringkan atau diasapi;;18
11;0210.93.00;Daging dari binatang melata termasuk ular dan penyu;Exception — Pada tabel disebut kura-kura yang sebagian atau seluruh daur hidupnya di air dan penyu;18
12;0301.11.10;Ikan hias air tawar, benih ikan;;19
13;0301.11.91;Ikan hidup: koi (Cyprinus carpio);;19
14;0301.11.92;Ikan hidup: ikan mas koki (Carassius auratus);;19
15;0301.11.93;Ikan hidup: ikan cupang aduan (Betta splendens);;19
16;0301.11.95;Ikan hidup: arwana (Scleropages formosus);;19
17;0301.11.99;Ikan hias air tawar hidup lainnya;;19
18;0301.19.10;Ikan hias hidup lainnya, benih ikan;;19
19;0301.19.90;Ikan hias hidup lainnya;;19
20;0301.91.00;Ikan hidup: trout (Salmo trutta dan Oncorhynchus spp.);;19
21;0301.92.00;Ikan hidup: sidat (Anguilla spp.);;19
22;0301.93.21;Ikan mas hidup kelompok Cyprinus, Carassius dan kerabatnya: bibit selain benih ikan;;19
23;0301.93.22;Ikan mas hidup kelompok Cyprinus, Carassius dan kerabatnya: benih ikan;;19
24;0301.93.29;Ikan mas hidup kelompok Cyprinus, Carassius dan kerabatnya: lainnya;;19
25;0301.93.31;Ikan mas hidup kelompok Catla, Labeo dan kerabatnya: bibit selain benih ikan;;20
26;0301.93.32;Ikan mas hidup kelompok Catla, Labeo dan kerabatnya: benih ikan;;20
27;0301.93.39;Ikan mas hidup kelompok Catla, Labeo dan kerabatnya: lainnya;;20
28;0301.94.00;Ikan hidup: tuna sirip biru Atlantik dan Pasifik;;20
29;0301.95.00;Ikan hidup: tuna sirip biru Selatan (Thunnus maccoyii);;20
30;0301.99.11;Ikan hidup: bibit bandeng dan kerapu;;20
31;0301.99.19;Ikan hidup: bandeng dan kerapu lainnya;;20
32;0301.99.22;Ikan hidup: ikan mas lainnya, bibit;;20
33;0301.99.23;Ikan hidup: ikan mas lainnya;;20
34;0301.99.24;Ikan hidup lainnya: bibit;;20
35;0301.99.29;Ikan hidup lainnya;;20
36;0301.99.31;Ikan hidup: bandeng, bibit;;20
37;0301.99.32;Ikan hidup: bandeng, lainnya;;20
38;0301.99.33;Ikan hidup: kerapu sunu (Plectropomus leopardus);;21
39;0301.99.34;Ikan hidup: kerapu macan (Epinephelus fuscoguttatus);;21
40;0301.99.35;Ikan hidup: kerapu bebek (Cromileptes altivelis);;21
41;0301.99.36;Ikan hidup: kerapu lainnya;;21
42;0301.99.41;Ikan hidup air tawar: tilapia (Oreochromis spp.);;21
43;0301.99.42;Ikan hidup air tawar: ikan mas lainnya untuk bibit;;21
44;0301.99.49;Ikan hidup air tawar lainnya;;21
45;0301.99.50;Ikan hidup lainnya: ikan air laut;;21
46;0301.99.90;Ikan hidup lainnya;;21
47;0302.11.00;Trout segar atau dingin (Salmo trutta, Oncorhynchus mykiss dan spesies trout lain dalam uraian tabel);;21
48;0302.13.00;Salmon Pasifik segar atau dingin (Oncorhynchus spp.);;21
49;0302.14.00;Salmon Atlantik (Salmo salar) dan salmon Danube (Hucho hucho), segar atau dingin;;21
50;0302.19.00;Salmon segar atau dingin lainnya;;22
51;0302.21.00;Halibut segar atau dingin (Reinhardtius hippoglossoides, Hippoglossus hippoglossus dan H. stenolepis);;22
52;0302.22.00;Plaice segar atau dingin (Pleuronectes platessa);;22
53;0302.23.00;Sole segar atau dingin (Solea spp.);;22
54;0302.24.00;Turbot segar atau dingin (Psetta maxima);;22
55;0302.29.00;Ikan pipih segar atau dingin lainnya;;22
56;0302.31.00;Albacore atau tuna sirip panjang segar atau dingin (Thunnus alalunga);;22
57;0302.32.00;Tuna sirip kuning segar atau dingin (Thunnus albacares);;22
58;0302.33.00;Cakalang segar atau dingin (Katsuwonus pelamis);;22
59;0302.34.00;Tuna mata besar segar atau dingin (Thunnus obesus);;22
60;0302.35.00;Tuna sirip biru Atlantik dan Pasifik segar atau dingin;;22
61;0302.36.00;Tuna sirip biru Selatan segar atau dingin (Thunnus maccoyii);;22
62;0302.39.00;Tuna segar atau dingin lainnya;;22
63;0302.41.00;Herring segar atau dingin (Clupea harengus, C. pallasii);;23
64;0302.42.00;Teri segar atau dingin (Engraulis spp.);;23
65;0302.43.00;Sarden, sardinella, brisling atau sprats segar atau dingin;;23
66;0302.44.00;Makarel segar atau dingin (Scomber spp.);;23
67;0302.45.00;Makarel jack dan makarel kuda segar atau dingin (Trachurus spp.);;23
68;0302.46.00;Cobia segar atau dingin (Rachycentron canadum);;23
69;0302.47.00;Todak segar atau dingin (Xiphias gladius);;23
70;0302.49.00;Kelompok ikan lain dalam kelompok herring, teri, sarden, makarel, todak, marlin dan ikan layar;;23
71;0302.51.00;Cod segar atau dingin (Gadus morhua, G. ogac, G. macrocephalus);;24
72;0302.52.00;Haddock segar atau dingin (Melanogrammus aeglefinus);;24
73;0302.53.00;Coalfish segar atau dingin (Pollachius virens);;24
74;0302.54.00;Hake segar atau dingin (Merluccius spp., Urophycis spp.);;24
75;0302.55.00;Alaska pollock segar atau dingin (Theragra chalcogramma);;24
76;0302.56.00;Blue whiting segar atau dingin (Micromesistius poutassou, M. australis);;24
77;0302.59.00;Ikan dari keluarga Bregmacerotidae, Euclichthyidae, Gadidae dan keluarga lain dalam uraian tabel;;24
78;0302.71.00;Tilapia segar atau dingin (Oreochromis spp.);;24
79;0302.72.10;Patin segar atau dingin (Pangasius pangasius);;25
80;0302.72.90;Catfish segar atau dingin lainnya (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.);;25
81;0302.73.00;Ikan mas segar atau dingin dan kerabatnya (Cyprinus spp., Carassius spp. dan spesies dalam uraian tabel);;25
82;0302.74.00;Sidat segar atau dingin (Anguilla spp.);;25
83;0302.79.00;Ikan segar atau dingin lainnya dalam kelompok tersebut;;25
84;0302.81.00;Dogfish dan hiu lainnya, segar atau dingin;;25
85;0302.82.00;Pari dan skates (Rajidae), segar atau dingin;;25
86;0302.83.00;Toothfish segar atau dingin (Dissostichus spp.);;25
87;0302.84.00;Seabass segar atau dingin (Dicentrarchus spp.);;25
88;0302.85.00;Seabream segar atau dingin (Sparidae);;25
89;0302.89.11;Kerapu laut segar atau dingin;;25
90;0302.89.12;Longfin mojarra segar atau dingin (Pentaprion longimanus);;25
91;0302.89.13;Bluntnose lizardfish segar atau dingin (Trachinocephalus myops);;25
92;0302.89.14;Layur dan croakers segar atau dingin (Lepturacanthus savala, Johnius belangerii, Chrysochir aureus, Pennahia anea);;26
93;0302.89.15;Indian threadfins segar atau dingin (Polynemus indicus);;26
94;0302.89.16;Scad torpedo, spotted sicklefish dan barracuda besar segar atau dingin;;26
95;0302.89.17;Bawal hitam segar atau dingin (Parastromatus niger);;26
96;0302.89.18;Kakap merah segar atau dingin (Lutjanus argentimaculatus);;26
97;0302.89.19;Ikan laut lainnya, segar atau dingin;;26
98;0302.89.22;Swamp barb segar atau dingin (Puntius chola);;26
99;0302.89.23;Silver grunts segar atau dingin (Pomadasys argenteus);;26
100;0302.89.27;Hilsa shad segar atau dingin (Tenualosa ilisha);;26
101;0302.89.28;Wallago dan giant river-catfish segar atau dingin (Wallago attu, Sperata seenghala);;26
102;0302.89.29;Ikan lainnya, segar atau dingin;;26
103;0302.91.00;Hati, telur dan sperma ikan segar atau dingin;;26
104;0302.92.00;Sirip hiu segar atau dingin;;26
105;0302.99.00;Sisa ikan lainnya yang dapat dimakan, segar atau dingin;;26
106;0303.11.00;Salmon sockeye atau salmon merah beku (Oncorhynchus nerka);;27
107;0303.12.00;Salmon Pasifik lainnya beku (Oncorhynchus gorbuscha, O. keta, O. tschawytscha, O. kisutch, O. masou, O. rhodurus);;27
108;0303.13.00;Salmon Atlantik (Salmo salar) dan salmon Danube (Hucho hucho) beku;;27
109;0303.14.00;Trout beku (Salmo trutta, Oncorhynchus mykiss, O. clarki, O. aguabonita, O. gilae, O. apache, O. chrysogaster);;27
110;0303.19.00;Salmon beku lainnya;;27
111;0303.23.00;Tilapia beku (Oreochromis spp.);;28
112;0303.24.00;Catfish beku (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.);;28
113;0303.25.00;Ikan mas beku dan kerabatnya (Cyprinus spp., Carassius spp., Ctenopharyngodon idellus, Hypophthalmichthys spp., Cirrhinus spp., Mylopharyngodon piceus, Catla catla, Labeo spp., Osteochilus hasselti, Leptobarbus hoevenii, Megalobrama spp.);;28
114;0303.26.00;Sidat beku (Anguilla spp.);;28
115;0303.29.00;Ikan lainnya dalam kelompok tilapia, catfish, ikan mas, sidat, Nile perch dan gabus;;28
116;0303.31.00;Halibut beku (Reinhardtius hippoglossoides, Hippoglossus hippoglossus, H. stenolepis);;28
117;0303.32.00;Plaice beku (Pleuronectes platessa);;28
118;0303.33.00;Sole beku (Solea spp.);;28
119;0303.34.00;Turbot beku (Psetta maxima);;28
120;0303.39.00;Ikan pipih beku lainnya;;28
121;0303.41.00;Albacore atau tuna sirip panjang beku (Thunnus alalunga);;29
122;0303.42.00;Tuna sirip kuning beku (Thunnus albacares);;29
123;0303.43.00;Cakalang beku (Katsuwonus pelamis);;29
124;0303.44.00;Tuna mata besar beku (Thunnus obesus);;29
125;0303.45.10;Tuna sirip biru Atlantik beku (Thunnus thynnus);;29
126;0303.45.90;Tuna sirip biru Pasifik beku (Thunnus orientalis);;29
127;0303.46.00;Tuna sirip biru Selatan beku (Thunnus maccoyii);;29
128;0303.49.10;Longtail tuna beku (Thunnus tonggol);;29
129;0303.49.90;Tuna beku lainnya;;29
130;0303.51.00;Herring beku (Clupea harengus, Clupea pallasii);;30
131;0303.53.00;Sarden, sardinella, brisling atau sprats beku;;30
132;0303.54.10;Makarel beku (Scomber scombrus, Scomber australasicus);;30
133;0303.54.20;Makarel Pasifik beku (Scomber japonicus);;30
134;0303.55.00;Makarel jack dan makarel kuda beku (Trachurus spp.);;30
135;0303.56.00;Cobia beku (Rachycentron canadum);;30
136;0303.57.00;Todak beku (Xiphias gladius);;30
137;0303.59.10;Makarel India beku (Rastrelliger kanagurta) dan makarel Island beku (Rastrelliger faughni);;30
138;0303.59.20;Bawal putih beku (Pampus spp.);;30
139;0303.59.90;Ikan lainnya dalam kelompok herring, teri, sarden, makarel, cobia, bawal putih, todak, marlin dan kelompok terkait;;30
140;0303.63.00;Cod beku (Gadus morhua, Gadus ogac, Gadus macrocephalus);;31
141;0303.64.00;Haddock beku (Melanogrammus aeglefinus);;31
142;0303.65.00;Coalfish beku (Pollachius virens);;31
143;0303.66.00;Hake beku (Merluccius spp., Urophycis spp.);;31
144;0303.67.00;Alaska pollock beku (Theragra chalcogramma);;31
145;0303.68.00;Blue whiting beku (Micromesistius poutassou, Micromesistius australis);;31
146;0303.69.00;Ikan lainnya dalam kelompok keluarga Bregmacerotidae, Euclichthyidae, Gadidae dan keluarga terkait;;31
147;0303.81.00;Dogfish dan hiu lainnya beku;;31
148;0303.82.00;Pari dan skates beku (Rajidae);;31
149;0303.83.00;Toothfish beku (Dissostichus spp.);;31
150;0303.84.00;Seabass beku (Dicentrarchus spp.);;31
151;0303.89.11;Kerapu laut beku;;31
152;0303.89.13;Bluntnose lizardfish beku (Trachinocephalus myops);;31
153;0303.89.14;Layur dan croakers beku (Lepturacanthus savala, Johnius belangerii, Chrysochir aureus, Pennahia anea);;31
154;0303.89.15;Indian threadfins beku (Polynemus indicus);;31
155;0303.89.16;Scad torpedo, spotted sicklefish dan barracuda besar beku;;32
156;0303.89.17;Bawal hitam beku (Parastromatus niger);;32
157;0303.89.18;Kakap merah beku (Lutjanus argentimaculatus);;32
158;0303.89.19;Ikan laut lainnya beku;;32
159;0303.89.22;Swamp barb beku (Puntius chola);;32
160;0303.89.23;Bandeng beku (Chanos chanos);;32
161;0303.89.24;Silver grunts beku (Pomadasys argenteus);;32
162;0303.89.27;Hilsa shad beku (Tenualosa ilisha);;32
163;0303.89.28;Wallago dan giant river-catfish beku (Wallago attu, Sperata seenghala);;32
164;0303.89.29;Ikan lainnya beku;;32
165;0303.91.00;Hati, telur dan sperma ikan beku;;32
166;0303.92.00;Sirip hiu beku;;32
167;0303.99.00;Bagian ikan beku lainnya yang dapat dimakan;;32
168;0304.31.00;Fillet segar atau dingin: tilapia (Oreochromis spp.);;33
169;0304.32.00;Fillet segar atau dingin: catfish (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.);;33
170;0304.33.00;Fillet segar atau dingin: Nile perch (Lates niloticus);;33
171;0304.39.00;Fillet segar atau dingin lainnya dalam kelompok tilapia, catfish, ikan mas, sidat, Nile perch dan gabus;;33
172;0304.41.00;Fillet segar atau dingin: salmon Pasifik (Oncorhynchus nerka, Oncorhynchus gorbuscha, Oncorhynchus keta, Oncorhynchus tschawytscha, Oncorhynchus kisutch, Oncorhynchus masou dan Oncorhynchus rhodurus), salmon Atlantik (Salmo salar) dan salmon Danube (Hucho hucho);;33
173;0304.42.00;Fillet segar atau dingin: trout (Salmo trutta, Oncorhynchus mykiss, Oncorhynchus clarki, Oncorhynchus aguabonita, Oncorhynchus gilae, Oncorhyncus apache dan Oncorhynchus chrysogaster);;33
174;0304.43.00;Fillet segar atau dingin: ikan pipih (Pleuronectidae, Bothidae, Cynoglossidae, Soleidae, Scophthalmidae dan Citharidae);;33
175;0304.44.00;Fillet segar atau dingin: ikan dari keluarga Bregmacerotidae, Euclichthyidae, Gadidae, Macrouridae, Melanonidae, Merlucciidae, Moridae dan Muraenolepididae;;34
176;0304.45.00;Fillet segar atau dingin: todak (Xiphias gladius);;34
177;0304.46.00;Fillet segar atau dingin: toothfish (Dissostichus spp.);;34
178;0304.47.00;Fillet segar atau dingin: dogfish dan hiu lainnya;;34
179;0304.48.00;Fillet segar atau dingin: pari dan skates (Rajidae);;34
180;0304.49.00;Fillet ikan segar atau dingin lainnya;;34
181;0304.51.00;Daging ikan lainnya, segar atau dingin: tilapia (Oreochromis spp.), catfish (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.), ikan mas (Cyprinus spp., Carassius spp., Ctenopharyngodon idellus, Hypophthalmichthys spp., Cirrhinus spp., Mylopharyngodon piceus, Catla catla, Labeo spp., Osteochilus hasselti, Leptobarbus hoeveni, Megalobrama spp.), sidat (Anguilla spp.), Nile perch (Lates niloticus) dan gabus (Channa spp.);;34
182;0304.52.00;Daging ikan lainnya, segar atau dingin: salmon (Salmonidae);;34
183;0304.53.00;Daging ikan lainnya, segar atau dingin: ikan dari keluarga Bregmacerotidae, Euclichthyidae, Gadidae, Macrouridae, Melanonidae, Merlucciidae, Moridae dan Muraenolepididae;;34
184;0304.54.00;Daging ikan lainnya, segar atau dingin: todak (Xiphias gladius);;34
185;0304.55.00;Daging ikan lainnya, segar atau dingin: toothfish (Dissostichus spp.);;34
186;0304.56.00;Daging ikan lainnya, segar atau dingin: dogfish dan hiu lainnya;;34
187;0304.57.00;Daging ikan lainnya, segar atau dingin: pari dan skates (Rajidae);;34
188;0304.59.00;Daging ikan lainnya, segar atau dingin: lain-lain;;34
189;0304.61.00;Fillet beku: tilapia (Oreochromis spp.);;35
190;0304.62.00;Fillet beku: catfish (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.);;35
191;0304.63.00;Fillet beku: Nile perch (Lates niloticus);;35
192;0304.69.00;Fillet beku lainnya dalam kelompok tilapia, catfish, ikan mas, sidat, Nile perch dan gabus;;35
193;0304.71.00;Fillet beku: cod (Gadus morhua, Gadus ogac, Gadus macrocephalus);;35
194;0304.72.00;Fillet beku: haddock (Melanogrammus aeglefinus);;35
195;0304.73.00;Fillet beku: coalfish (Pollachius virens);;35
196;0304.74.00;Fillet beku: hake (Merluccius spp., Urophycis spp.);;35
197;0304.75.00;Fillet beku: Alaska pollock (Theragra chalcogramma);;35
198;0304.79.00;Fillet beku lainnya dalam kelompok keluarga Bregmacerotidae, Euclichthyidae, Gadidae, Macrouridae, Melanonidae, Merlucciidae, Moridae dan Muraenolepididae;;35
199;0304.81.00;Fillet beku: salmon Pasifik (Oncorhynchus nerka, Oncorhynchus gorbuscha, Oncorhynchus keta, Oncorhynchus tschawytscha, Oncorhynchus kisutch, Oncorhynchus masou dan Oncorhynchus rhodurus), salmon Atlantik (Salmo salar) dan salmon Danube (Hucho hucho);;35
200;0304.82.00;Fillet beku: trout (Salmo trutta, Oncorhynchus mykiss, Oncorhynchus clarki, Oncorhynchus aguabonita, Oncorhynchus gilae, Oncorhyncus apache dan Oncorhynchus chrysogaster);;35
201;0304.83.00;Fillet beku: ikan pipih (Pleuronectidae, Bothidae, Cynoglossidae, Soleidae, Scophthalmidae dan Citharidae);;36
202;0304.84.00;Fillet beku: todak (Xiphias gladius);;36
203;0304.85.00;Fillet beku: toothfish (Dissostichus spp.);;36
204;0304.86.00;Fillet beku: herring (Clupea harengus, Clupea pallasii);;36
205;0304.87.00;Fillet beku: tuna (dari genus Thunnus) dan cakalang (Katsuwonus pelamis);;36
206;0304.88.00;Fillet beku: dogfish, hiu lainnya, pari dan skates (Rajidae);;36
207;0304.89.10;Fillet beku: mahi-mahi (Coryphaena hippurus);;36
208;0304.89.90;Fillet ikan beku lainnya;;36
209;0304.91.00;Daging ikan lainnya, beku: todak (Xiphias gladius);;36
210;0304.92.00;Daging ikan lainnya, beku: toothfish (Dissostichus spp.);;36
211;0304.93.00;Daging ikan lainnya, beku: tilapia (Oreochromis spp.), catfish (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.), ikan mas (Cyprinus spp., Carassius spp., Ctenopharyngodon idellus, Hypophthalmichthys spp., Cirrhinus spp., Mylopharyngodon piceus, Catla catla, Labeo spp., Osteochilus hasselti, Leptobarbus hoeveni, Megalobrama spp.), sidat (Anguilla spp.), Nile perch (Lates niloticus) dan gabus (Channa spp.);;36
212;0304.94.00;Daging ikan lainnya, beku: Alaska pollock (Theragra chalcogramma);;36
213;0304.95.00;Daging ikan lainnya, beku: ikan dari keluarga Bregmacerotidae, Euclichthyidae, Gadidae, Macrouridae, Melanonidae, Merlucciidae, Moridae dan Muraenolepididae, selain Alaska pollock (Theragra chalcogramma);;36
214;0304.96.00;Daging ikan lainnya, beku: dogfish dan hiu lainnya;;37
215;0304.97.00;Daging ikan lainnya, beku: pari dan skates (Rajidae);;37
216;0304.99.10;Daging ikan lainnya, beku: surimi (daging ikan cincang);;37
217;0304.99.90;Daging ikan lainnya, beku: lain-lain;;37
218;0305.20.10;Hati, telur dan sperma dari ikan air tawar, dikeringkan, diasinkan atau dalam air garam;;37
219;0305.20.90;Hati, telur dan sperma ikan, dikeringkan, diasapi, diasinkan atau dalam air garam: lain-lain;;37
220;0305.31.00;Fillet ikan dikeringkan, diasinkan atau dalam air garam, tetapi tidak diasapi: tilapia (Oreochromis spp.), catfish (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.), ikan mas (Cyprinus spp., Carassius spp., Ctenopharyngodon idellus, Hypophthalmichthys spp., Cirrhinus spp., Mylopharyngodon piceus, Catla catla, Labeo spp., Osteochilus hasselti, Leptobarbus hoeveni, Megalobrama spp.), sidat (Anguilla spp.), Nile perch (Lates niloticus) dan gabus (Channa spp.);;37
221;0305.32.00;Fillet ikan dikeringkan, diasinkan atau dalam air garam, tetapi tidak diasapi: ikan dari keluarga Bregmacerotidae, Euclichthyidae, Gadidae, Macrouridae, Melanonidae, Merlucciidae, Moridae dan Muraenolepididae;;37
222;0305.39.10;Fillet ikan dikeringkan, diasinkan atau dalam air garam, tetapi tidak diasapi: ikan garfish air tawar (Xenentodon cancila), ikan kambing bersirip kuning (Upeneus vittatus) dan ikan long-rakered trevally (Ulua mentalis);;38
223;0305.39.20;Fillet ikan dikeringkan, diasinkan atau dalam air garam, tetapi tidak diasapi: layur (Lepturacanthus savala), Belanger's croakers (Johnius belangerii), Reeve's croakers (Chrysochir aureus) dan bigeye croakers (Pennahia anea);;38
224;0305.39.91;Fillet ikan air tawar lainnya, dikeringkan, diasinkan atau dalam air garam, tetapi tidak diasapi;;38
225;0305.39.92;Fillet ikan air laut lainnya, dikeringkan, diasinkan atau dalam air garam, tetapi tidak diasapi;;38
226;0305.39.99;Fillet ikan lainnya, dikeringkan, diasinkan atau dalam air garam, tetapi tidak diasapi;;38
227;0305.41.00;Ikan diasapi, termasuk fillet, selain sisa ikan yang dapat dimakan: salmon Pasifik (Oncorhynchus nerka, Oncorhynchus gorbuscha, Oncorhynchus keta, Oncorhynchus tschawytscha, Oncorhynchus kisutch, Oncorhynchus masou dan Oncorhynchus rhodurus), salmon Atlantik (Salmo salar) dan salmon Danube (Hucho hucho);;38
228;0305.42.00;Ikan diasapi, termasuk fillet, selain sisa ikan yang dapat dimakan: herring (Clupea harengus, Clupea pallasii);;38
229;0305.43.00;Ikan diasapi, termasuk fillet, selain sisa ikan yang dapat dimakan: trout (Salmo trutta, Oncorhynchus mykiss, Oncorhynchus clarki, Oncorhynchus aguabonita, Oncorhynchus gilae, Oncorhyncus apache dan Oncorhynchus chrysogaster);;38
230;0305.44.00;Ikan diasapi, termasuk fillet, selain sisa ikan yang dapat dimakan: tilapia (Oreochromis spp.), catfish (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.), ikan mas (Cyprinus spp., Carassius spp., Ctenopharyngodon idellus, Hypophthalmichthys spp., Cirrhinus spp., Mylopharyngodon piceus, Catla catla, Labeo spp., Osteochilus hasselti, Leptobarbus hoeveni, Megalobrama spp.), sidat (Anguilla spp.), Nile perch (Lates niloticus) dan gabus (Channa spp.);;38
231;0305.49.10;Ikan diasapi, termasuk fillet, selain sisa ikan yang dapat dimakan: cakalang (Katsuwonus pelamis);;39
232;0305.49.90;Ikan diasapi lainnya, termasuk fillet, selain sisa ikan yang dapat dimakan;;39
233;0305.51.00;Ikan dikeringkan, diasinkan maupun tidak tetapi tidak diasapi, selain sisa ikan yang dapat dimakan: cod (Gadus morhua, Gadus ogac, Gadus macrocephalus);;39
234;0305.52.00;Ikan dikeringkan, diasinkan maupun tidak tetapi tidak diasapi, selain sisa ikan yang dapat dimakan: tilapia (Oreochromis spp.), catfish (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.), ikan mas (Cyprinus spp., Carassius spp., Ctenopharyngodon idellus, Hypophthalmichthys spp., Cirrhinus spp., Mylopharyngodon piceus, Catla catla, Labeo spp., Osteochilus hasselti, Leptobarbus hoeveni, Megalobrama spp.), sidat (Anguilla spp.), Nile perch (Lates niloticus) dan gabus (Channa spp.);;39
235;0305.53.00;Ikan dikeringkan, diasinkan maupun tidak tetapi tidak diasapi, selain sisa ikan yang dapat dimakan: ikan dari keluarga Bregmacerotidae, Euclichthyidae, Gadidae, Macrouridae, Melanonidae, Merlucciidae, Moridae dan Muraenolepididae, selain cod (Gadus morhua, Gadus ogac, Gadus macrocephalus);;39
236;0305.54.00;Ikan dikeringkan, diasinkan maupun tidak tetapi tidak diasapi, selain sisa ikan yang dapat dimakan: herring (Clupea harengus, Clupea pallasii), teri (Engraulis spp.), sarden (Sardina pilchardus, Sardinops spp.), sardinella (Sardinella spp.), brisling atau sprats (Sprattus sprattus), makarel (Scomber scombrus, Scomber australasicus, Scomber japonicus), makarel Indian (Rastrelliger spp.), seerfishes (Scomberomorus spp.), makarel jack dan makarel kuda (Trachurus spp.), jacks dan crevalles (Caranx spp.), cobia (Rachycentron canadum), bawal putih (Pampus spp.), Pacific saury (Cololabis saira), scads (Decapterus spp.), capelin (Mallotus villosus), todak (Xiphias gladius), Kawakawa (Euthynnus affinis), bonitos (Sarda spp.), marlin, ikan layar dan spearfish (Istiophoridae);;39
237;0305.59.21;Ikan laut dikeringkan, diasinkan maupun tidak tetapi tidak diasapi, selain sisa ikan yang dapat dimakan: teri (Stolephorus spp., Coilia spp., Setipinna spp., Lycothrissa spp., Thryssa spp. dan Encrasicholina spp.);;40
238;0305.59.29;Ikan laut lainnya, dikeringkan, diasinkan maupun tidak tetapi tidak diasapi, selain sisa ikan yang dapat dimakan;;40
239;0305.59.90;Ikan lainnya, dikeringkan, diasinkan maupun tidak tetapi tidak diasapi, selain sisa ikan yang dapat dimakan;;40
240;0305.61.00;Ikan diasinkan tetapi tidak dikeringkan atau tidak diasapi dan ikan dalam air garam, selain sisa ikan yang dapat dimakan: herring (Clupea harengus, Clupea pallasii);;40
241;0305.62.00;Ikan diasinkan tetapi tidak dikeringkan atau tidak diasapi dan ikan dalam air garam, selain sisa ikan yang dapat dimakan: cod (Gadus morhua, Gadus ogac, Gadus macrocephalus);;40
242;0305.63.00;Ikan diasinkan tetapi tidak dikeringkan atau tidak diasapi dan ikan dalam air garam, selain sisa ikan yang dapat dimakan: teri (Engraulis spp.);;40
243;0305.64.00;Ikan diasinkan tetapi tidak dikeringkan atau tidak diasapi dan ikan dalam air garam, selain sisa ikan yang dapat dimakan: tilapia (Oreochromis spp.), catfish (Pangasius spp., Silurus spp., Clarias spp., Ictalurus spp.), ikan mas (Cyprinus spp., Carassius spp., Ctenopharyngodon idellus, Hypophthalmichthys spp., Cirrhinus spp., Mylopharyngodon piceus, Catla catla, Labeo spp., Osteochilus hasselti, Leptobarbus hoeveni, Megalobrama spp.), sidat (Anguilla spp.), Nile perch (Lates niloticus) dan gabus (Channa spp.);;40
244;0305.69.10;Ikan laut lainnya, diasinkan tetapi tidak dikeringkan atau tidak diasapi dan ikan dalam air garam, selain sisa ikan yang dapat dimakan;;41
245;0305.69.90;Ikan lainnya, diasinkan tetapi tidak dikeringkan atau tidak diasapi dan ikan dalam air garam, selain sisa ikan yang dapat dimakan;;41
246;0305.71.10;Sirip hiu dikeringkan atau diasapi;;41
247;0305.71.90;Sirip hiu lainnya dalam cakupan pos 03.05;;41
248;0305.72.11;Perut ikan: cod, dalam cakupan pos 03.05;;41
249;0305.72.19;Perut ikan: lain-lain, dalam cakupan pos 03.05;;41
250;0305.72.91;Kepala ikan, ekor dan perut — subkelompok lain-lain: cod, dalam cakupan pos 03.05;;41
251;0305.72.99;Kepala ikan, ekor dan perut — subkelompok lain-lain: lain-lain, dalam cakupan pos 03.05;;41
252;0305.79.10;Sirip, kepala, ekor, perut dan sisa ikan lainnya yang dapat dimakan — subpos lain-lain: cod, dalam cakupan pos 03.05;;41
253;0305.79.90;Sirip, kepala, ekor, perut dan sisa ikan lainnya yang dapat dimakan — subpos lain-lain: lain-lain, dalam cakupan pos 03.05;;41
254;0306.11.10;Lobster karang dan udang laut besar lainnya (Palinurus spp., Panulirus spp., Jasus spp.) — beku, diasapi;;41
255;0306.11.90;Lobster karang dan udang laut besar lainnya (Palinurus spp., Panulirus spp., Jasus spp.) — beku, lain-lain;;41
256;0306.12.10;Lobster (Homarus spp.) — beku, diasapi;;42
257;0306.12.90;Lobster (Homarus spp.) — beku, lain-lain;;42
258;0306.14.11;Kepiting cangkang lunak — beku, diasapi;;42
259;0306.14.19;Kepiting lainnya — beku, diasapi;;42
260;0306.14.91;Kepiting beku, subkelompok lain-lain: swimming crab (kepiting dari keluarga Portunidae);;42
261;0306.14.92;Kepiting beku, subkelompok lain-lain: king crab (kepiting dari keluarga Lithodidae);;42
262;0306.14.93;Kepiting beku, subkelompok lain-lain: snow crab (kepiting dari keluarga Oregoniidae);;42
263;0306.14.99;Kepiting beku, subkelompok lain-lain: lainnya;;42
264;0306.15.00;Lobster Norwegia (Nephrops norvegicus) — beku;;42
265;0306.16.00;Udang dan udang besar air dingin (Pandalus spp., Crangon crangon) — beku;;42
266;0306.17.11;Udang windu (Penaeus monodon) — beku, tanpa kepala;;42
267;0306.17.19;Udang windu (Penaeus monodon) — beku, lain-lain;;42
268;0306.17.21;Udang vanamei (Liptopenaeus vannamei) — beku, tanpa kepala, dengan ekor;;42
269;0306.17.22;Udang vanamei (Liptopenaeus vannamei) — beku, tanpa kepala, tanpa ekor;;42
270;0306.17.29;Udang vanamei (Liptopenaeus vannamei) — beku, lain-lain;;42
271;0306.17.30;Udang galah (Macrobrachium rosenbergii) — beku;;42
272;0306.17.90;Udang dan udang besar lainnya — beku;;42
273;0306.19.00;Krustasea lainnya — beku;;42
274;0306.31.10;Lobster karang dan udang laut besar lainnya (Palinurus spp., Panulirus spp., Jasus spp.) — bibit;;43
275;0306.31.20;Lobster karang dan udang laut besar lainnya (Palinurus spp., Panulirus spp., Jasus spp.) — lain-lain, hidup;;43
276;0306.31.30;Lobster karang dan udang laut besar lainnya (Palinurus spp., Panulirus spp., Jasus spp.) — segar atau dingin;;43
277;0306.32.10;Lobster (Homarus spp.) — bibit;;43
278;0306.32.20;Lobster (Homarus spp.) — lain-lain, hidup;;43
279;0306.32.30;Lobster (Homarus spp.) — segar atau dingin;;43
280;0306.33.11;Blue crab (Callinectes spp.) dan snow crab (kepiting dari keluarga Oregoniidae) — hidup;;43
281;0306.33.12;Blue crab (Callinectes spp.) dan snow crab (kepiting dari keluarga Oregoniidae) — segar atau dingin;;43
282;0306.33.91;Kepiting lainnya — hidup;;43
283;0306.33.92;Kepiting lainnya — segar atau dingin;;43
284;0306.34.00;Lobster Norwegia (Nephrops norvegicus) — hidup, segar atau dingin;;43
285;0306.35.10;Udang dan udang besar air dingin (Pandalus spp., Crangon crangon) — bibit;;43
286;0306.35.20;Udang dan udang besar air dingin (Pandalus spp., Crangon crangon) — lain-lain, hidup;;43
287;0306.35.30;Udang dan udang besar air dingin (Pandalus spp., Crangon crangon) — segar atau dingin;;43
288;0306.36.11;Udang windu (Penaeus monodon) — bibit;;43
289;0306.36.12;Udang vanamei (Liptopenaeus vannamei) — bibit;;43
290;0306.36.13;Udang galah (Macrobrachium rosenbergii) — bibit;;43
291;0306.36.19;Udang dan udang besar lainnya — bibit;;43
292;0306.36.21;Udang windu (Penaeus monodon) — lain-lain, hidup;;43
293;0306.36.22;Udang vanamei (Liptopenaeus vannamei) — lain-lain, hidup;;43
294;0306.36.23;Udang galah (Macrobrachium rosenbergii) — lain-lain, hidup;;43
295;0306.36.29;Udang dan udang besar lainnya — lain-lain, hidup;;44
296;0306.36.31;Udang windu (Penaeus monodon) — segar atau dingin;;44
297;0306.36.32;Udang vanamei (Liptopenaeus vannamei) — segar atau dingin;;44
298;0306.36.33;Udang galah (Macrobrachium rosenbergii) — segar atau dingin;;44
299;0306.36.39;Udang dan udang besar lainnya — segar atau dingin;;44
300;0306.39.10;Krustasea lainnya — hidup;;44
301;0306.39.20;Krustasea lainnya — segar atau dingin;;44
302;0306.91.21;Lobster karang dan udang laut besar lainnya (Palinurus spp., Panulirus spp., Jasus spp.) — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, diasapi;;44
303;0306.91.29;Lobster karang dan udang laut besar lainnya (Palinurus spp., Panulirus spp., Jasus spp.) — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, lainnya;;44
304;0306.91.31;Lobster karang dan udang laut besar lainnya (Palinurus spp., Panulirus spp., Jasus spp.) — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, diasapi;;44
305;0306.91.39;Lobster karang dan udang laut besar lainnya (Palinurus spp., Panulirus spp., Jasus spp.) — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, lainnya;;44
306;0306.92.21;Lobster (Homarus spp.) — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, diasapi;;44
307;0306.92.29;Lobster (Homarus spp.) — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, lainnya;;44
308;0306.92.31;Lobster (Homarus spp.) — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, diasapi;;44
309;0306.92.39;Lobster (Homarus spp.) — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, lainnya;;44
310;0306.93.21;Kepiting — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, diasapi;;45
311;0306.93.29;Kepiting — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, lainnya;;45
312;0306.93.31;Kepiting — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, diasapi;;45
313;0306.93.39;Kepiting — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, lainnya;;45
314;0306.94.21;Lobster Norwegia (Nephrops norvegicus) — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, diasapi;;45
315;0306.94.29;Lobster Norwegia (Nephrops norvegicus) — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, lainnya;;45
316;0306.94.31;Lobster Norwegia (Nephrops norvegicus) — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, diasapi;;45
317;0306.94.39;Lobster Norwegia (Nephrops norvegicus) — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, lainnya;;45
318;0306.95.21;Udang dan udang besar — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, bercangkang, dikukus atau direbus;;45
319;0306.95.29;Udang dan udang besar — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, lainnya;;45
320;0306.95.30;Udang dan udang besar — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran;;45
321;0306.99.21;Krustasea lainnya — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, diasapi;;45
322;0306.99.29;Krustasea lainnya — subpos lain-lain, dalam kemasan kedap udara untuk penjualan eceran, lainnya;;45
323;0306.99.31;Krustasea lainnya — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, diasapi;;45
324;0306.99.39;Krustasea lainnya — subpos lain-lain, selain subkelompok kemasan kedap udara untuk penjualan eceran, lainnya;;45
325;0307.11.10;Tiram — hidup;;46
326;0307.11.20;Tiram — segar atau dingin;;46
327;0307.12.00;Tiram — beku;;46
328;0307.19.20;Tiram — dikeringkan, diasinkan atau dalam air garam;;46
329;0307.19.30;Tiram — diasapi;;46
330;0307.21.10;Kerang dan moluska lainnya dari keluarga Pectinidae — hidup;;46
331;0307.21.20;Kerang dan moluska lainnya dari keluarga Pectinidae — segar atau dingin;;46
332;0307.22.00;Kerang dan moluska lainnya dari keluarga Pectinidae — beku;;46
333;0307.29.30;Kerang dan moluska lainnya dari keluarga Pectinidae — dikeringkan, diasinkan atau dalam air garam;;46
334;0307.29.40;Kerang dan moluska lainnya dari keluarga Pectinidae — diasapi;;46
335;0307.31.10;Remis (Mytillus spp., Perna spp.) — hidup;;46
336;0307.31.20;Remis (Mytillus spp., Perna spp.) — segar atau dingin;;46
337;0307.32.00;Remis (Mytillus spp., Perna spp.) — beku;;46
338;0307.39.30;Remis (Mytillus spp., Perna spp.) — dikeringkan, diasinkan atau dalam air garam;;46
339;0307.39.40;Remis (Mytillus spp., Perna spp.) — diasapi;;46
340;0307.42.11;Cumi-cumi (Sepia officinalis, Rossia macrosoma, Sepiola spp.) dan sotong (Ommastrephes spp., Loligo spp., Nototodarus spp., Sepioteuthis spp.) — hidup;;47
341;0307.42.19;Cumi-cumi dan sotong lainnya — hidup;;47
342;0307.42.21;Cumi-cumi (Sepia officinalis, Rossia macrosoma, Sepiola spp.) dan sotong (Ommastrephes spp., Loligo spp., Nototodarus spp., Sepioteuthis spp.) — segar atau dingin;;47
343;0307.42.29;Cumi-cumi dan sotong lainnya — segar atau dingin;;47
344;0307.43.10;Cumi-cumi (Sepia officinalis, Rossia macrosoma, Sepiola spp.) dan sotong (Ommastrephes spp., Loligo spp., Nototodarus spp., Sepioteuthis spp.) — beku;;47
345;0307.43.90;Cumi-cumi dan sotong lainnya — beku;;47
346;0307.49.21;Cumi-cumi (Sepia officinalis, Rossia macrosoma, Sepiola spp.) dan sotong (Ommastrephes spp., Loligo spp., Nototodarus spp., Sepioteuthis spp.) — dikeringkan, diasinkan atau dalam air garam;;47
347;0307.49.29;Cumi-cumi dan sotong lainnya — dikeringkan, diasinkan atau dalam air garam;;47
348;0307.49.31;Cumi-cumi (Sepia officinalis, Rossia macrosoma, Sepiola spp.) dan sotong (Ommastrephes spp., Loligo spp., Nototodarus spp., Sepioteuthis spp.) — diasapi;;47
349;0307.49.39;Cumi-cumi dan sotong lainnya — diasapi;;47
350;0307.51.10;Gurita (Octopus spp.) — hidup;;48
351;0307.51.20;Gurita (Octopus spp.) — segar atau dingin;;48
352;0307.52.00;Gurita (Octopus spp.) — beku;;48
353;0307.59.20;Gurita (Octopus spp.) — dikeringkan, diasinkan atau dalam air garam;;48
354;0307.59.30;Gurita (Octopus spp.) — diasapi;;48
355;0307.60.10;Siput, selain siput laut — hidup;;48
356;0307.60.20;Siput, selain siput laut — segar, dingin atau beku;;48
357;0307.60.40;Siput, selain siput laut — dikeringkan, diasinkan atau dalam air garam;;48
358;0307.60.50;Siput, selain siput laut — diasapi;;48
359;0307.71.10;Remis, tiram dan kerang dari keluarga Arcidae, Arcticidae, Cardiidae, Donacidae, Hiatellidae, Mactridae, Mesodesmatidae, Myidae, Semelidae, Solecurtidae, Solenidae, Tridacnidae dan Veneridae — hidup;;48
360;0307.71.20;Remis, tiram dan kerang dari keluarga Arcidae, Arcticidae, Cardiidae, Donacidae, Hiatellidae, Mactridae, Mesodesmatidae, Myidae, Semelidae, Solecurtidae, Solenidae, Tridacnidae dan Veneridae — segar atau dingin;;48
361;0307.72.00;Remis, tiram dan kerang dari keluarga Arcidae, Arcticidae, Cardiidae, Donacidae, Hiatellidae, Mactridae, Mesodesmatidae, Myidae, Semelidae, Solecurtidae, Solenidae, Tridacnidae dan Veneridae — beku;;48
362;0307.79.30;Remis, tiram dan kerang dari keluarga Arcidae, Arcticidae, Cardiidae, Donacidae, Hiatellidae, Mactridae, Mesodesmatidae, Myidae, Semelidae, Solecurtidae, Solenidae, Tridacnidae dan Veneridae — dikeringkan, diasinkan atau dalam air garam;;48
363;0307.79.40;Remis, tiram dan kerang dari keluarga Arcidae, Arcticidae, Cardiidae, Donacidae, Hiatellidae, Mactridae, Mesodesmatidae, Myidae, Semelidae, Solecurtidae, Solenidae, Tridacnidae dan Veneridae — diasapi;;48
364;0307.81.10;Abalon (Haliotis spp.) — hidup;;48
365;0307.81.20;Abalon (Haliotis spp.) — segar atau dingin;;49
366;0307.82.10;Stromboid conch (Strombus spp.) — hidup;;49
367;0307.82.20;Stromboid conch (Strombus spp.) — segar atau dingin;;49
368;0307.83.00;Abalon (Haliotis spp.) — beku;;49
369;0307.84.00;Stromboid conch (Strombus spp.) — beku;;49
370;0307.87.10;Abalon (Haliotis spp.) — dikeringkan, diasinkan atau dalam air garam;;49
371;0307.87.20;Abalon (Haliotis spp.) — diasapi;;49
372;0307.88.10;Stromboid conch (Strombus spp.) — dikeringkan, diasinkan atau dalam air garam;;49
373;0307.88.20;Stromboid conch (Strombus spp.) — diasapi;;49
374;0307.91.10;Moluska lainnya — hidup;;49
375;0307.91.20;Moluska lainnya — segar atau dingin;;49
376;0307.92.00;Moluska lainnya — beku;;49
377;0307.99.30;Moluska lainnya — dikeringkan, diasinkan atau dalam air garam;;49
378;0307.99.40;Moluska lainnya — diasapi;;49
379;0308.11.10;Teripang (Stichopus japonicus, Holothurioidea) — hidup;;50
380;0308.11.20;Teripang (Stichopus japonicus, Holothurioidea) — segar atau dingin;;50
381;0308.12.00;Teripang (Stichopus japonicus, Holothurioidea) — beku;;50
382;0308.19.20;Teripang (Stichopus japonicus, Holothurioidea) — dikeringkan, diasinkan atau dalam air garam;;50
383;0308.19.30;Teripang (Stichopus japonicus, Holothurioidea) — diasapi;;50
384;0308.21.10;Bulu babi (Strongylocentrotus spp., Paracentrotus lividus, Loxechinus albus, Echichinus esculentus) — hidup;;50
385;0308.21.20;Bulu babi (Strongylocentrotus spp., Paracentrotus lividus, Loxechinus albus, Echichinus esculentus) — segar atau dingin;;50
386;0308.22.00;Bulu babi (Strongylocentrotus spp., Paracentrotus lividus, Loxechinus albus, Echichinus esculentus) — beku;;50
387;0308.29.20;Bulu babi (Strongylocentrotus spp., Paracentrotus lividus, Loxechinus albus, Echichinus esculentus) — dikeringkan, diasinkan atau dalam air garam;;50
388;0308.29.30;Bulu babi (Strongylocentrotus spp., Paracentrotus lividus, Loxechinus albus, Echichinus esculentus) — diasapi;;50
389;0308.30.10;Ubur-ubur (Rhopilema spp.) — hidup;;50
390;0308.30.20;Ubur-ubur (Rhopilema spp.) — segar atau dingin;;50
391;0308.30.30;Ubur-ubur (Rhopilema spp.) — beku;;50
392;0308.30.40;Ubur-ubur (Rhopilema spp.) — dikeringkan, diasinkan atau dalam air garam;;50
393;0308.30.50;Ubur-ubur (Rhopilema spp.) — diasapi;;50
394;0308.90.10;Invertebrata air lainnya selain krustasea dan moluska — hidup;;50
395;0308.90.20;Invertebrata air lainnya selain krustasea dan moluska — segar atau dingin;;51
396;0308.90.30;Invertebrata air lainnya selain krustasea dan moluska — beku;;51
397;0308.90.40;Invertebrata air lainnya selain krustasea dan moluska — dikeringkan, diasinkan atau dalam air garam;;51
398;0308.90.50;Invertebrata air lainnya selain krustasea dan moluska — diasapi;;51
399;0309.10.00;Tepung, tepung kasar dan pelet dari ikan, layak untuk dikonsumsi manusia;;51
400;0309.90.11;Tepung, tepung kasar dan pelet dari krustasea, layak untuk dikonsumsi manusia — segar atau dingin;;51
401;0309.90.12;Tepung, tepung kasar dan pelet dari krustasea, layak untuk dikonsumsi manusia — beku;;51
402;0309.90.19;Tepung, tepung kasar dan pelet dari krustasea, layak untuk dikonsumsi manusia — lain-lain;;51
403;0309.90.21;Tepung, tepung kasar dan pelet dari moluska, layak untuk dikonsumsi manusia — segar atau dingin;;51
404;0309.90.22;Tepung, tepung kasar dan pelet dari moluska, layak untuk dikonsumsi manusia — beku;;51
405;0309.90.29;Tepung, tepung kasar dan pelet dari moluska, layak untuk dikonsumsi manusia — lain-lain;;51
406;0309.90.90;Tepung, tepung kasar dan pelet dari invertebrata air lainnya, layak untuk dikonsumsi manusia;;51
407;0410.90.20;Telur penyu;;51
408;0507.90.20;Tempurung kura-kura, dalam cakupan pos 05.07;Exception (penanda tercantum pada subpos induk 0507.90);51
409;0507.90.90;Lain-lain pada subpos 0507.90 dalam cakupan pos 05.07;Exception (penanda tercantum pada subpos induk 0507.90);52
410;0508.00.20;Cangkang moluska, krustasea atau echinodermata, dalam cakupan pos 05.08;;52
411;0508.00.90;Lain-lain pada pos 05.08 (koral dan barang serupa, cangkang moluska, krustasea atau echinodermata dan cuttle-bone, bubuk dan sisanya);;52
412;0510.00.00;Ambar, kastor, jebat dan kesturi, kantaridi, empedu kering maupun tidak, kelenjar dan produk binatang lainnya yang digunakan dalam olahan produk farmasi, segar, dingin, beku atau diawetkan sementara secara lain;EX — Ambergris yang berasal dari muntahan ikan paus;52
413;0511.91.10;Telur dan sperma — produk dari ikan, krustasea, moluska atau invertebrata air lainnya dalam cakupan subpos 0511.91;;52
414;0511.91.20;Telur artemia;;53
415;0511.91.30;Kulit ikan;;53
416;0511.91.90;Lain-lain pada subpos 0511.91 — produk dari ikan, krustasea, moluska atau invertebrata air lainnya dan binatang mati dari Bab 3;;53
417;0511.99.30;Sponge alami;;53
418;1212.21.11;Rumput laut dan ganggang lainnya, layak untuk dikonsumsi manusia, dikeringkan tetapi tidak ditumbuk: Eucheuma spinosum;;53
419;1212.21.12;Rumput laut dan ganggang lainnya, layak untuk dikonsumsi manusia, dikeringkan tetapi tidak ditumbuk: Eucheuma cottonii;;53
420;1212.21.13;Rumput laut dan ganggang lainnya, layak untuk dikonsumsi manusia, dikeringkan tetapi tidak ditumbuk: Gracilaria spp.;;53
421;1212.21.19;Rumput laut dan ganggang lainnya, layak untuk dikonsumsi manusia, dikeringkan tetapi tidak ditumbuk: lain-lain;;54
422;1212.21.90;Rumput laut dan ganggang lainnya, layak untuk dikonsumsi manusia — lain-lain;;54
423;1212.29.11;Rumput laut dan ganggang lainnya pada subpos 1212.29 — segar, didinginkan atau dikeringkan, dari jenis yang digunakan di farmasi;;54
424;1212.29.19;Rumput laut dan ganggang lainnya pada subpos 1212.29 — segar, didinginkan atau dikeringkan, dalam kelompok untuk pencelupan, penyamakan, wewangian, farmasi, insektisida, fungisida atau tujuan serupa: lain-lain;;54
425;1212.29.20;Rumput laut dan ganggang lainnya pada subpos 1212.29 — lain-lain, segar, didinginkan atau dikeringkan;;54
426;1212.29.30;Rumput laut dan ganggang lainnya pada subpos 1212.29 — lain-lain, dibekukan;;54
427;1302.31.00;Agar-agar — dalam kelompok lendir dan pengental, dimodifikasi maupun tidak, berasal dari produk nabati;;54
428;1302.39.11;Karaginan — bubuk, semi-murni;;54
429;1302.39.12;Karaginan — bubuk, murni;;54
430;1302.39.13;Karaginan — Alkali treated carrageenan chips (ATCC);;54
431;1302.39.19;Karaginan — lain-lain;;54
432;1504.10.20;Minyak hati ikan dan fraksinya — fraksi padat, dimurnikan maupun tidak tetapi tidak dimodifikasi secara kimia;;54
433;1504.10.90;Minyak hati ikan dan fraksinya — lain-lain, dimurnikan maupun tidak tetapi tidak dimodifikasi secara kimia;;54
434;1504.20.10;Lemak dan minyak serta fraksinya dari ikan, selain minyak hati ikan — fraksi padat, dimurnikan maupun tidak tetapi tidak dimodifikasi secara kimia;;55
435;1504.20.90;Lemak dan minyak serta fraksinya dari ikan, selain minyak hati ikan — lain-lain, dimurnikan maupun tidak tetapi tidak dimodifikasi secara kimia;;55
436;1504.30.00;Lemak dan minyak serta fraksinya dari binatang laut menyusui (mamalia laut), dimurnikan maupun tidak tetapi tidak dimodifikasi secara kimia;;55
437;1603.00.90;Lain-lain pada pos 16.03 (ekstrak dan jus dari daging, ikan atau krustasea, moluska atau invertebrata air lainnya);;55
438;1604.11.10;Salmon diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — dalam kemasan kedap udara untuk penjualan eceran;;55
439;1604.11.90;Salmon diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — lain-lain;;55
440;1604.12.10;Herring diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — dalam kemasan kedap udara untuk penjualan eceran;;55
441;1604.12.90;Herring diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — lain-lain;;55
442;1604.13.11;Sarden diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — dalam kemasan kedap udara untuk penjualan eceran;;55
443;1604.13.19;Sarden diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — lain-lain;;55
444;1604.13.91;Ikan diolah atau diawetkan pada subpos 1604.13 (sarden, sardinella dan brisling atau sprat), utuh atau dalam potongan tetapi tidak dicincang — dalam kemasan kedap udara untuk penjualan eceran;;55
445;1604.13.99;Lain-lain pada subpos 1604.13 (sarden, sardinella dan brisling atau sprat), dalam kelompok ikan diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang;;55
446;1604.14.11;Tuna diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang;;56
447;1604.14.19;Lain-lain pada subpos 1604.14 (tuna, cakalang dan bonito dari Sarda spp.), dalam kelompok ikan diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang;;56
448;1604.14.91;Tuna setengah masak, dalam kelompok ikan diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang;;56
449;1604.14.99;Lain-lain pada subpos 1604.14 (tuna, cakalang dan bonito dari Sarda spp.), dalam kelompok ikan diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang;;56
450;1604.15.10;Makarel diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — dalam kemasan kedap udara untuk penjualan eceran;;56
451;1604.15.90;Makarel diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — lain-lain;;56
452;1604.16.10;Teri diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — dalam kemasan kedap udara untuk penjualan eceran;;56
453;1604.16.90;Teri diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — lain-lain;;56
454;1604.17.10;Sidat diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — dalam kemasan kedap udara untuk penjualan eceran;;56
455;1604.17.90;Sidat diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — lain-lain;;56
456;1604.18.10;Sirip hiu diolah atau diawetkan — siap untuk dikonsumsi langsung;;56
457;1604.18.91;Sirip hiu diolah atau diawetkan, subkelompok lain-lain — dalam kemasan kedap udara untuk penjualan eceran;;56
458;1604.18.99;Sirip hiu diolah atau diawetkan, subkelompok lain-lain — lainnya;;56
459;1604.19.20;Makarel kuda diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — dalam kemasan kedap udara untuk penjualan eceran;;56
460;1604.19.30;Ikan lainnya diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — dalam kemasan kedap udara untuk penjualan eceran;;56
461;1604.19.90;Ikan lainnya diolah atau diawetkan, utuh atau dalam potongan tetapi tidak dicincang — lain-lain;;56
462;1604.20.20;Ikan diolah atau diawetkan lainnya — sosis ikan;;56
463;1604.20.30;Ikan diolah atau diawetkan lainnya — bakso ikan;;56
464;1604.20.40;Ikan diolah atau diawetkan lainnya — pasta ikan;;57
465;1604.20.91;Ikan diolah atau diawetkan lainnya, subkelompok lain-lain — dalam kemasan kedap udara untuk penjualan eceran;;57
466;1604.20.99;Ikan diolah atau diawetkan lainnya, subkelompok lain-lain — lainnya;;57
467;1604.31.00;Kaviar;;57
468;1604.32.00;Pengganti kaviar yang diolah dari telur ikan;;57
469;1605.10.11;Kepiting diolah atau diawetkan: swimming crab (kepiting dari keluarga Portunidae) — dalam kemasan kedap udara untuk penjualan eceran;;57
470;1605.10.12;Kepiting diolah atau diawetkan: king crab (kepiting dari keluarga Lithodidae) — dalam kemasan kedap udara untuk penjualan eceran;;57
471;1605.10.13;Kepiting diolah atau diawetkan: snow crab (kepiting dari keluarga Oregoniidae) — dalam kemasan kedap udara untuk penjualan eceran;;57
472;1605.10.14;Kepiting lainnya diolah atau diawetkan — dalam kemasan kedap udara untuk penjualan eceran;;57
473;1605.10.90;Kepiting diolah atau diawetkan — lain-lain;;57
474;1605.21.00;Udang dan udang besar diolah atau diawetkan — tidak dalam kemasan kedap udara;;57
475;1605.29.20;Udang dan udang besar diolah atau diawetkan, subpos 1605.29 — bakso udang;;57
476;1605.29.30;Udang dan udang besar diolah atau diawetkan, subpos 1605.29 — udang diberi tepung;;57
477;1605.29.90;Udang dan udang besar diolah atau diawetkan, subpos 1605.29 — lain-lain;;57
478;1605.30.00;Lobster diolah atau diawetkan;;57
479;1605.40.00;Krustasea lainnya diolah atau diawetkan;;57
480;1605.51.00;Tiram diolah atau diawetkan;;57
481;1605.52.00;Kerang kipas, termasuk kerang ratu, diolah atau diawetkan;;57
482;1605.53.00;Remis diolah atau diawetkan;;57
483;1605.54.10;Sotong dan cumi-cumi diolah atau diawetkan — dalam kemasan kedap udara untuk penjualan eceran;;58
484;1605.54.90;Sotong dan cumi-cumi diolah atau diawetkan — lain-lain;;58
485;1605.55.00;Gurita diolah atau diawetkan;;58
486;1605.56.00;Kerang, tiram dan arkshells diolah atau diawetkan;;58
487;1605.57.10;Abalon diolah atau diawetkan — dalam kemasan kedap udara untuk penjualan eceran;;58
488;1605.57.90;Abalon diolah atau diawetkan — lain-lain;;58
489;1605.58.00;Siput, selain siput laut, diolah atau diawetkan;;58
490;1605.59.00;Moluska lainnya diolah atau diawetkan;;58
491;1605.61.00;Teripang diolah atau diawetkan;;58
492;1605.62.00;Bulu babi diolah atau diawetkan;;58
493;1605.63.00;Ubur-ubur diolah atau diawetkan;;58
494;1605.69.00;Invertebrata air lainnya diolah atau diawetkan;;58
495;1901.90.99;Lain-lain pada subpos 1901.90, dalam cakupan ekstrak malt dan olahan makanan pos 19.01;Exception — Hanya ekstrak malt yang bahan dasarnya berasal dari produk ikan, krustasea atau moluska;58
496;1902.20.30;Pasta diisi dengan ikan, krustasea atau moluska, dimasak atau diolah secara lain maupun tidak;;59
497;2103.90.12;Saus ikan — dalam kelompok saus dan olahan daripadanya;;59
498;2103.90.21;Pasta udang termasuk terasi (belacan) — dalam kelompok campuran bahan penyedap dan campuran bumbu;;59
499;2103.90.29;Campuran bahan penyedap dan campuran bumbu — lain-lain pada subpos 2103.90;EX — Hanya saus dan olahan yang bahan dasarnya mengandung produk ikan;59
500;2301.20.10;Tepung, tepung kasar dan pelet dari ikan, tidak layak untuk dikonsumsi manusia — kandungan protein kurang dari 60% menurut beratnya;;59
501;2301.20.20;Tepung, tepung kasar dan pelet dari ikan, tidak layak untuk dikonsumsi manusia — kandungan protein 60% atau lebih menurut beratnya;;60
502;2301.20.90;Tepung, tepung kasar dan pelet dari ikan, krustasea, moluska atau invertebrata air lainnya, tidak layak untuk dikonsumsi manusia — lain-lain pada subpos 2301.20;;60
503;2309.90.13;Makanan lengkap untuk hewan — dari jenis yang cocok untuk udang;;60
504;2309.90.19;Makanan lengkap untuk hewan — lain-lain;Exception — Hanya untuk yang mengandung bahan dari ikan atau krustasea atau invertebrata air;60
505;2309.90.20;Premix, suplemen makanan atau tambahan makanan untuk hewan;Exception — Hanya untuk yang mengandung bahan dari ikan atau krustasea atau invertebrata air;60
506;2309.90.90;Olahan dari jenis yang digunakan untuk makanan hewan — lain-lain pada subpos 2309.90;Exception — Hanya untuk yang mengandung bahan dari ikan atau krustasea atau invertebrata air;60
507;2501.00.10;Garam meja;;60
508;2501.00.20;Garam batu tidak diproses;;60
509;2501.00.50;Air laut;;60
510;2501.00.91;Garam dan natrium klorida pada subkelompok lain-lain — dengan kandungan natrium klorida lebih dari 60% tetapi kurang dari 97%, dihitung dari basis kering, diperkaya dengan yodium;;60
511;2501.00.99;Garam dan natrium klorida — lain-lain pada pos 25.01;;60
512;3002.42.00;Vaksin untuk obat hewan;Exception — Hanya vaksin atau obat berupa sediaan biologik, bahan patogenik, yang mengandung mikroba hidup dan/atau bagiannya yang membawa unsur patogen dari penyakit ikan;61
513;3503.00.61;Lem ikan — dalam kelompok lem lainnya dari bahan hewani;;61
514;4103.20.00;Hide dan skin mentah dari binatang melata, segar atau diasinkan, dikeringkan, dikapur, diasamkan atau diawetkan secara lain, tetapi tidak disamak, tidak diolah secara perkamen atau tidak diolah lebih lanjut, dihilangkan bulunya atau split maupun tidak, selain yang dikecualikan oleh Catatan 1(b) atau Catatan 1(c) dalam Bab 41;Exception — Hanya hide dan skin mentah lainnya yang berasal dari binatang melata yang sebagian atau seluruh daur hidupnya berada di air;62
515;4106.40.00;Hide dan skin dari binatang melata, disamak atau crust, tanpa wol atau bulu, split maupun tidak, tetapi tidak diolah lebih lanjut;Exception — Hanya hide dan skin mentah lainnya yang berasal dari binatang melata yang sebagian atau seluruh daur hidupnya berada di air;62
516;4113.30.00;Kulit samak dari binatang melata yang diolah lebih lanjut setelah penyamakan atau crusting, termasuk yang diolah secara perkamen, tanpa wol atau bulu, split maupun tidak, selain kulit samak dari pos 41.14;Exception — Hanya hide dan skin mentah lainnya yang berasal dari binatang melata yang sebagian atau seluruh daur hidupnya berada di air;62
517;7101.10.00;Mutiara alam;;63
518;7101.21.00;Mutiara budidaya — tidak dikerjakan;;63
519;7101.22.00;Mutiara budidaya — dikerjakan;;63
520;9601.90.11;Kulit kerang atau tempurung kura-kura dikerjakan dan barang daripadanya — tempat cerutu atau sigaret, wadah tembakau dan barang pajangan;;63
521;9601.90.12;Nukleus mutiara — dalam kelompok kulit kerang atau tempurung kura-kura dikerjakan dan barang daripadanya;;63
522;9601.90.19;Kulit kerang atau tempurung kura-kura dikerjakan dan barang daripadanya — lain-lain;;63
`;

const HS_BERKAS = (() => {
  'use strict';

  const hasil = {
    data: [],
    subpos: [],
    errors: []
  };

  // Mendukung pemisah titik koma dan kolom berkutip.
  function pisahKolom(teks) {
    const kolom = [];
    let isi = '';
    let dalamKutip = false;
    let selesaiKutip = false;

    for (let i = 0; i < teks.length; i++) {
      const ch = teks[i];

      if (dalamKutip) {
        if (ch === '"' && teks[i + 1] === '"') {
          isi += '"';
          i++;
        } else if (ch === '"') {
          dalamKutip = false;
          selesaiKutip = true;
        } else {
          isi += ch;
        }
        continue;
      }

      if (ch === ';') {
        kolom.push(isi.trim());
        isi = '';
        selesaiKutip = false;
      } else if (ch === '"') {
        if (isi.trim() !== '' || selesaiKutip) {
          throw new Error('Posisi tanda kutip tidak valid.');
        }
        isi = '';
        dalamKutip = true;
      } else {
        if (selesaiKutip && ch.trim() !== '') {
          throw new Error('Ada teks setelah tanda kutip penutup.');
        }
        isi += ch;
      }
    }

    if (dalamKutip) {
      throw new Error('Tanda kutip belum ditutup.');
    }

    kolom.push(isi.trim());
    return kolom;
  }

  try {
    const baris = HS_CSV
      .replace(/^\uFEFF/, '')
      .replace(/\r\n?/g, '\n')
      .split('\n')
      .map((teks, indeks) => ({
        teks,
        nomor: indeks + 1
      }))
      .filter((item) => item.teks.trim() !== '');

    const judul = baris.shift();

    if (
      !judul ||
      pisahKolom(judul.teks).join(';').toLowerCase() !==
        'no;kode;uraian;keterangan;halaman'
    ) {
      throw new Error(
        'Judul kolom harus: no;kode;uraian;keterangan;halaman'
      );
    }

    if (baris.length === 0) {
      throw new Error('CSV belum berisi data.');
    }

    const kodeTerpakai = new Set();

    for (const item of baris) {
      try {
        const kolom = pisahKolom(item.teks);

        if (kolom.length !== 5) {
          throw new Error(
            `Ada ${kolom.length} kolom, seharusnya 5.`
          );
        }

        const [no, kodeAsli, uraian, keterangan, halaman] = kolom;

        if (no && !/^\d+$/.test(no)) {
          throw new Error('Nomor harus berupa angka atau kosong.');
        }

        if (
          !/^(?:\d{8}|\d{4}\.\d{2}\.\d{2}|\d{6}|\d{4}\.\d{2})$/
            .test(kodeAsli)
        ) {
          throw new Error(`Format kode tidak valid: ${kodeAsli}`);
        }

        const digit = kodeAsli.replace(/\./g, '');
        const kode = digit.length === 8
          ? `${digit.slice(0, 4)}.${digit.slice(4, 6)}.${digit.slice(6)}`
          : `${digit.slice(0, 4)}.${digit.slice(4)}`;

        if (kodeTerpakai.has(kode)) {
          throw new Error(`Kode ${kode} terduplikasi.`);
        }

        if (!uraian || !/^\d+$/.test(halaman)) {
          throw new Error('Uraian kosong atau halaman tidak valid.');
        }

        kodeTerpakai.add(kode);

        const data = {
          no: no ? Number(no) : null,
          kode,
          uraian,
          keterangan,
          halaman
        };

        if (digit.length === 8) {
          hasil.data.push(data);
        } else {
          // Contoh: 0208.40 merupakan subpos induk.
          hasil.subpos.push(data);
        }
      } catch (error) {
        hasil.errors.push(
          `Baris ${item.nomor}: ${error.message}`
        );
      }
    }
  } catch (error) {
    hasil.errors.push(error.message);
  }

  // Jangan memakai katalog yang terbaca sebagian akibat error.
  if (hasil.errors.length > 0) {
    hasil.data = [];
    hasil.subpos = [];
  }

  return hasil;
})();

const HS_DATA = HS_BERKAS.data;