/* =====================================================
 * data-nama-hs.js
 *
 * Daftar terbaru: 291 entri dari pengguna.
 *
 * Format:
 * [no, nama Inggris, nama Indonesia, nama ilmiah, kode HS]
 *
 * Kode dan nama dipertahankan sesuai masukan pengguna.
 * Pemetaan merupakan kandidat, belum pengesahan HS.
 * Catatan pemeriksaan menggunakan nomor daftar terbaru.
 * Tidak memuat tingkatan risiko.
 * ===================================================== */

const HS_NAMA_RAW = [
  [1,"FISH MAW","GELEMBUNG RENANG IKAN/PERUT IKAN KERING","disesuaikan dengan komoditinya","0305.72.19"],
  [2,"FRESH GROUPER FISH","IKAN KERAPU SEGAR","Epinephelus spp","0302.89.11"],
  [3,"FROZEN GROUPER FISH","IKAN KERAPU BEKU","Epinephelus spp","0303.89.11"],
  [4,"FRESH MACKEREL FISH","IKAN TENGGIRI SEGAR","Scomberomorus spp.","0302.49.00"],
  [5,"FROZEN MACKEREL FISH","IKAN TENGGIRI BEKU","Scomberomorus spp.","0303.59.90"],
  [6,"FRESH SILVER POMFRET FISH","IKAN BAWAL PUTIH SEGAR","Pampus argenteus","0302.49.00"],
  [7,"FROZEN SILVER POMFRET FISH","IKAN BAWAL PUTIH BEKU","Pampus argenteus","0303.59.20"],
  [8,"FRESH BLACK POMFRET FISH","IKAN BAWAL HITAM SEGAR","Parastromateus niger","0302.89.17"],
  [9,"FROZEN BLACK POMFRET FISH","IKAN BAWAL HITAM BEKU","Parastromateus niger","0303.89.17"],
  [10,"FRESH RED SNAPPER (OTHER LUTJANUS SPP.)","IKAN KAKAP MERAH SEGAR (LUTJANUS LAINNYA)","Lutjanus spp. (other than L. malabaricus and L. argentimaculatus)","0302.89.19"],
  [11,"FRESH MALABAR RED SNAPPER","IKAN KAKAP MERAH MALABAR SEGAR","Lutjanus malabaricus","0302.89.19"],
  [12,"FRESH MANGROVE RED SNAPPER","IKAN KAKAP MERAH BAKAU SEGAR","Lutjanus argentimaculatus","0302.89.18"],
  [13,"FROZEN RED SNAPPER (OTHER LUTJANUS SPP.)","IKAN KAKAP MERAH BEKU (LUTJANUS LAINNYA)","Lutjanus spp. (other than L. malabaricus and L. argentimaculatus)","0303.89.19"],
  [14,"FROZEN MALABAR RED SNAPPER","IKAN KAKAP MERAH MALABAR BEKU","Lutjanus malabaricus","0303.89.19"],
  [15,"FROZEN MANGROVE RED SNAPPER","IKAN KAKAP MERAH BAKAU BEKU","Lutjanus argentimaculatus","0303.89.18"],
  [16,"FROZEN MILK FISH","IKAN BANDENG BEKU","Chanos chanos","0303.89.23"],
  [17,"FRESH MILK FISH","IKAN BANDENG SEGAR","Chanos chanos","0302.89.19"],
  [18,"FROZEN BONELESS MILKFISH","IKAN BANDENG TANPA DURI BEKU","Chanos chanos","0304.89.90"],
  [19,"FRESH FLOUNDER FISH","IKAN SEBELAH SEGAR","Pseudorhombus spp/Paralichthys spp","0302.29.00"],
  [20,"FROZEN FLOUNDER FISH","IKAN SEBELAH BEKU","Pseudorhombus spp/Paralichthys spp","0303.39.00"],
  [21,"FRESH PIKE CONGER","IKAN MALONG SEGAR","Muraenesox cinereus","0302.89.19"],
  [22,"FROZEN PIKE CONGER","IKAN MALONG BEKU","Muraenesox cinereus","0303.89.19"],
  [23,"FRESH MOONSHINE FISH","IKAN BULAN BULAN SEGAR","Mene maculata","0302.89.19"],
  [24,"FROZEN MOONSHINE FISH","IKAN BULAN BULAN BEKU","Mene maculata","0303.89.19"],
  [25,"FRESH MOONFISH FILLET","DAGING BULAN BULAN SEGAR","Mene maculata","0304.59.00"],
  [26,"FROZEN MOONFISH FILLET","DAGING BULAN BULAN BEKU","Mene maculata","0304.89.90"],
  [27,"FRESH PONYFISH","IKAN OTEK SEGAR/IKAN PUPUT SEGAR","Leiognathus spp","0302.89.19"],
  [28,"FROZEN PONYFISH","IKAN OTEK BEKU/IKAN PUPUT BEKU","Leiognathus spp","0303.89.19"],
  [29,"FRESH QUEENFISH","FRESH QUEENFISH SEGAR","Scomberoides commersonnianus","0302.89.19"],
  [30,"FROZEN QUEENFISH","FRESH QUEENFISH BEKU","Scomberoides commersonnianus","0303.89.19"],
  [31,"FRESH BARRAMUNDI","IKAN KAKAP PUTIH SEGAR","Lates calcarifer","0302.89.19"],
  [32,"FROZEN BARRAMUNDI","IKAN KAKAP PUTIH BEKU","Lates calcarifer","0303.89.19"],
  [33,"FRESH THREADFIN BREAM","IKAN KURISI SEGAR/IKAN ARUT SEGAR","Nemipterus spp","0302.89.19"],
  [34,"FROZEN THREADFIN BREAM","IKAN KURISI BEKU/IKAN ARUT BEKU","Nemipterus spp","0303.89.19"],
  [35,"FRESH CROAKER","IKAN GULAMA SEGAR","Nibea spp","0302.89.19"],
  [36,"FROZEN CROAKER","IKAN GULAMA BEKU","Nibea spp","0303.89.19"],
  [37,"DRIED CROAKER","IKAN GULAMA KERING","Nibea spp","0305.59.29"],
  [38,"FRESH SEA CATFISH","IKAN MANYUNG SEGAR","Ariidae spp","0302.89.19"],
  [39,"FROZEN SEA CATFISH","IKAN MANYUNG BEKU","Ariidae spp","0303.89.19"],
  [40,"FROZEN SEA CATFISH ROE","TELUR IKAN MANYUNG BEKU","Ariidae spp","0303.91.00"],
  [41,"FROZEN EEL FILLET","FILLET IKAN SIDAT BEKU","Anguilla spp","0304.69.00"],
  [42,"LIVE MUD CRAB","KEPITING BAKAU HIDUP","Scylla spp","0306.33.91"],
  [43,"FROZEN COOKED CRAB","KEPITING MASAK BEKU/OLAHAN KEPITING BEKU","Scylla spp","0306.14.99"],
  [44,"FROZEN MUD CRAB","KEPITING BAKAU BEKU","Scylla spp","0306.14.99"],
  [45,"FRESH MUD CRAB","KEPITING BAKAU SEGAR","Scylla spp","0306.33.92"],
  [46,"BLACK TIGER FROZEN SHRIMP","UDANG WINDU BEKU","Penaeus monodon","0306.17.19"],
  [47,"FRESH GIANT TIGER PRAWN","UDANG WINDU SEGAR","Penaeus monodon","0306.36.31"],
  [48,"DRIED SHRIMP","UDANG KERING","Metapenaeus spp","0306.95.30"],
  [49,"FRESH WHITE SHRIMP","UDANG PUTIH SEGAR","Penaeus merguiensis","0306.36.39"],
  [50,"FROZEN WHITE SHRIMP","UDANG PUTIH BEKU","Penaeus merguiensis","0306.17.90"],
  [51,"PINK FROZEN SHRIMP","UDANG PINK BEKU","Metapenaeus affinis","0306.17.90"],
  [52,"PINK FRESH SHRIMP","UDANG PINK SEGAR","Metapenaeus affinis","0306.36.39"],
  [53,"YELLOW FROZEN SHRIMP","UDANG KUNING BEKU","Penaeus indicus","0306.17.90"],
  [54,"YELLOW FRESH SHRIMP","UDANG KUNING SEGAR","Penaeus indicus","0306.36.39"],
  [55,"LIVE BLOOD COCKLE","KERANG DARAH HIDUP","Anadara granosa","0307.71.10"],
  [56,"FRESH BLOOD COCKELS","KERANG DARAH","Anadara granosa","0307.71.20"],
  [57,"LIVE CLAM","KERANG HIDUP","Meretrix spp","0307.71.10"],
  [58,"LIVE FRESHWATER SNAIL","SIPUT AIR TAWAR HIDUP","Pomacea canaliculata / Viviparus spp.","0307.60.10"],
  [59,"LIVE ABALONE","ABALON HIDUP","Haliotis spp.","0307.81.10"],
  [60,"LIVE HORN SEA SNAIL","SIPUT LAUT TANDUK HIDUP","Telescopium telescopium","0307.91.10"],
  [61,"FRESH OR CHILLED HORN SEA SNAIL","SIPUT LAUT TANDUK SEGAR ATAU DINGIN","Telescopium telescopium","0307.91.20"],
  [62,"FROZEN HORN SEA SNAIL","SIPUT LAUT TANDUK BEKU","Telescopium telescopium","0307.92.00"],
  [63,"DRIED, SALTED OR BRINED HORN SEA SNAIL","SIPUT LAUT TANDUK KERING, ASIN, ATAU DALAM AIR GARAM","Telescopium telescopium","0307.99.30"],
  [64,"SMOKED HORN SEA SNAIL","SIPUT LAUT TANDUK DIASAPI","Telescopium telescopium","0307.99.40"],
  [65,"FRESH FOURFINGER THREADFIN","IKAN SENANGIN SEGAR/IKAN KURAU SEGAR","Eleutheronema tetradactylum","0302.89.19"],
  [66,"FROZEN FOURFINGER THREADFIN","IKAN SENANGIN BEKU/IKAN KURAU BEKU","Eleutheronema tetradactylum","0303.89.19"],
  [67,"DRIED FOURFINGER THREADFIN","IKAN SENANGIN KERING/IKAN KURAU KERING","Eleutheronema tetradactylum","0305.59.29"],
  [68,"FRESH LEOPARD GROUPER FISH","IKAN KERAPU MACAN SEGAR","Epinephelus fuscoguttatus","0302.89.11"],
  [69,"FROZEN LEOPARD GROUPER FISH","IKAN KERAPU MACAN BEKU","Epinephelus fuscoguttatus","0303.89.11"],
  [70,"FRESH CHINESE POMFRET","IKAN BAWAL RAJA/TIONGKOK SEGAR","Pampus chinensis","0302.49.00"],
  [71,"FROZEN CHINESE POMFRET","IKAN BAWAL RAJA/TIONGKOK BEKU","Pampus chinensis","0303.59.20"],
  [72,"FRESH CONGER EEL","IKAN SIDAT BELUT SEGAR","Conger spp","0302.89.19"],
  [73,"FROZEN CONGER EEL","IKAN SIDAT BELUT BEKU","Conger spp","0303.89.19"],
  [74,"FRESH YELLOW PIKE CONGER","IKAN BELUT PIKE KUNING SEGAR","Muraenesox cinereus","0302.89.19"],
  [75,"LIVE SAND GOBY","IKAN BETUTU HIDUP","Oxyeleotris marmorata","0301.99.49"],
  [76,"FRESH MARBLE GOBY","IKAN BETUTU SEGAR","Oxyeleotris marmorata","0302.89.29"],
  [77,"FROZEN MARBLE GOBY","IKAN BETUTU BEKU","Oxyeleotris marmorata","0303.89.29"],
  [78,"LIVE LEOPARD CORAL GROUPER","IKAN KERAPU HIDUP","Plectropomus leopardus","0301.99.33"],
  [79,"FRESH BARRACUDA","IKAN ALU ALU SEGAR","Sphyraena sp.","0302.89.16"],
  [80,"FROZEN BARRACUDA","IKAN ALU ALU BEKU","Sphyraena sp.","0303.89.16"],
  [81,"FRESH MOZAMBIQUE TILAPIA","IKAN MUJAIR SEGAR","Oreochromis mossambicus","0302.71.00"],
  [82,"FROZEN MOZAMBIQUE TILAPIA","IKAN MUJAIR SEGAR","Oreochromis mossambicus","0303.23.00"],
  [83,"FROZEN SQUID","CUMI-CUMI BEKU","loligo Sp.","0307.43.10"],
  [84,"BANANA PRAWN","UDANG BANANA","Penaeus","0306.36.39"],
  [85,"FRESH QUEENFISH","IKAN KUWE Segar","Caranx ignobilis","0302.49.00"],
  [86,"LIVE BETTA FISH","IKAN CUPANG Hidup","Betta spp.","0301.11.99"],
  [87,"DRIED ANCHOVIES","IKAN TERI Kering","Stolephorus spp.","0305.59.21"],
  [88,"DRIED MARINE FISH","IKAN LAUT Kering","-.","0305.59.29"],
  [89,"DRIED FRESHWATER FISH","IKAN TAWAR Kering","-.","0305.59.90"],
  [90,"ORNAMENTAL SNAKEHEAD SEED","BENIH GABUS HIAS","Channa sp","0301.11.10"],
  [91,"COMMON CARP SEED","BENIH IKAN MAS","Cyprinus carpio","0301.93.22"],
  [92,"CATFISH SEED / TILAPIA SEED / PANGASIUS SEED","BENIH LELE / BENIH NILA / BENIH PATIN","Clarias sp / Oreochromis spp / Pangasius sp","0301.99.24"],
  [93,"GIANT TIGER PRAWN POST LARVAE","BENIH UDANG WINDU","Penaeus monodon","0306.36.11"],
  [94,"BORNEO SUCKER / ORNAMENTAL SNAKEHEAD","BORNEO SUCKER / IKAN GABUS HIAS","Hillstream loaches / Channa sp","0301.11.99"],
  [95,"CRAB / LOBSTER / SWIMMING CRAB SHELL","CANGKANG KEPITING / CANGKANG LOBSTER / CANGKANG RAJUNGAN","-.","0508.00.20"],
  [96,"FRESH OR CHILLED RAW MUD CRAB MEAT OR CLAWS","DAGING ATAU CAPIT KEPITING BAKAU MENTAH, SEGAR ATAU DINGIN","Scylla spp.","0306.33.92"],
  [97,"FROZEN RAW MUD CRAB MEAT OR CLAWS","DAGING ATAU CAPIT KEPITING BAKAU MENTAH, BEKU","Scylla spp.","0306.14.99"],
  [98,"FRESH OR CHILLED RAW SWIMMING CRAB MEAT","DAGING RAJUNGAN MENTAH, SEGAR ATAU DINGIN","Portunus pelagicus","0306.33.92"],
  [99,"FROZEN RAW SWIMMING CRAB MEAT","DAGING RAJUNGAN MENTAH, BEKU","Portunus pelagicus","0306.14.91"],
  [100,"DRIED SQUID","CUMI-CUMI KERING","Sepiola spp, Loligo spp","0307.49.21"],
  [101,"FRESH SQUID","CUMI-CUMI SEGAR","Sepiola spp, Loligo spp","0307.42.21"],
  [102,"FROZEN FISH MEAT OTHER","DAGING IKAN BEKU LAINNYA","-.","0304.99.90"],
  [103,"FROZEN TILAPIA FILLET","DAGING IKAN NILA BEKU (FILLET)","Oreochromis spp, Tilapia sp","0304.61.00"],
  [104,"FRESH RAY MEAT","DAGING IKAN PARI SEGAR","Rajidae","0304.48.00"],
  [105,"FROZEN PANGASIUS / CATFISH FILLET","DAGING IKAN PATIN / LELE BEKU","Pangasius spp, Clarias spp","0304.62.00"],
  [106,"FRESH FRESHWATER FISH FILLET","DAGING IKAN SEGAR (FILLET)","Oreochromis spp, Pangasius spp, Clarias spp, Cyprinus spp","0304.51.00"],
  [107,"DRIED SHRIMP / EBI / PAPAI / REBON","EBI / UDANG PAPAI KERING / UDANG REBON KERING","Mysis relicta, Acetes indicus","0306.95.30"],
  [108,"FROZEN RAW CRAB","FROZEN RAW CRAB","-.","0306.14.99"],
  [109,"FROZEN OCTOPUS","GURITA BEKU","Octopus spp","0307.52.00"],
  [110,"FRESH OCTOPUS","GURITA SEGAR","Octopus spp","0307.51.20"],
  [111,"SALTED CROAKER, WHOLE, NOT DRIED OR SMOKED","IKAN GULAMA ASIN, UTUH, TIDAK DIKERINGKAN ATAU DIASAPI","Johnius belangerii","0305.69.10"],
  [112,"DRIED OR SALTED CROAKER, WHOLE","IKAN GULAMA KERING ATAU ASIN, UTUH","Johnius belangerii","0305.59.29"],
  [113,"DRIED, SALTED OR BRINED CROAKER FILLETS","FILLET IKAN GULAMA KERING, ASIN, ATAU DALAM AIR GARAM","Johnius belangerii","0305.39.20"],
  [114,"SALTED SEA CATFISH, WHOLE, NOT DRIED OR SMOKED","IKAN MANYUNG/OTEK ASIN, UTUH, TIDAK DIKERINGKAN ATAU DIASAPI","Plicofollis tonggol","0305.69.10"],
  [115,"DRIED SEA CATFISH, WHOLE","IKAN MANYUNG/OTEK KERING, UTUH","Plicofollis tonggol","0305.59.29"],
  [116,"DRIED, SALTED OR BRINED SEA CATFISH FILLETS","FILLET IKAN MANYUNG/OTEK KERING, ASIN, ATAU DALAM AIR GARAM","Plicofollis tonggol","0305.39.92"],
  [117,"SALTED POMFRET, WHOLE, NOT DRIED OR SMOKED","IKAN BAWAL ASIN, UTUH, TIDAK DIKERINGKAN ATAU DIASAPI","Pampus spp.","0305.69.10"],
  [118,"DRIED OR SALTED POMFRET, WHOLE","IKAN BAWAL KERING ATAU ASIN, UTUH","Pampus spp.","0305.54.00"],
  [119,"DRIED, SALTED OR BRINED MILKFISH FILLETS","FILLET IKAN BANDENG KERING, ASIN, ATAU DALAM AIR GARAM","Chanos chanos","0305.39.92"],
  [120,"DRIED MILKFISH, WHOLE","IKAN BANDENG KERING, UTUH","Chanos chanos","0305.59.29"],
  [121,"DRIED MILKFISH","IKAN BANDENG KERING","Chanos chanos","0305.59.29"],
  [122,"FROZEN SILVER POMFRET","IKAN BAWAL PUTIH BEKU","Pampus spp","0303.59.20"],
  [123,"DRIED SILVER POMFRET","IKAN BAWAL PUTIH KERING","Pampus spp","0305.54.00"],
  [124,"FRESH SILVER POMFRET / TONGKOL","IKAN BAWAL PUTIH SEGAR / IKAN TONGKOL SEGAR","Pampus spp / Euthynnus affinis","0302.49.00"],
  [125,"FROZEN SKIPJACK TUNA","IKAN CAKALANG BEKU","Katsuwonus pelamis","0303.43.00"],
  [126,"DRIED CROAKER","IKAN GULAMA KERING","Johnius spp","0305.59.29"],
  [127,"DRIED BOMBAY DUCK / MANYUNG / PEPIJA","IKAN KERING PEPIJA / TIPIS / MANYUNG KERING","Harpadon nehereus / Arius thalassinus","0305.59.29"],
  [128,"FROZEN COMMON CARP","IKAN MAS BEKU","Cyprinus sp","0303.25.00"],
  [129,"LIVE NILE TILAPIA","IKAN NILA HIDUP","Tilapia sp, Oreochromis sp","0301.99.41"],
  [130,"FROZEN RAY","IKAN PARI BEKU","Rajidae","0303.82.00"],
  [131,"FRESH RAY","IKAN PARI SEGAR","Rajidae","0302.82.00"],
  [132,"FROZEN PANGASIUS","IKAN PATIN BEKU","Pangasius sp","0303.24.00"],
  [133,"FRESH PANGASIUS","IKAN PATIN SEGAR","Pangasius sp","0302.72.90"],
  [134,"FRESH CHUB MACKEREL","IKAN SALEM / MAKAREL SEGAR","Scomber japonicus","0302.44.00"],
  [135,"FROZEN SARDINE","IKAN SARDEN / LEMURU BEKU","Sardinella aurita, Sardinella sp","0303.53.00"],
  [136,"FRESH SARDINE","IKAN SARDEN / LEMURU SEGAR","Sardinella aurita, Sardinella sp","0302.43.00"],
  [137,"FROZEN KING MACKEREL","IKAN TENGGIRI BEKU","Scomberomorus commerson, Scomberomorus sp","0303.59.90"],
  [138,"FRESH KING MACKEREL","IKAN TENGGIRI SEGAR","Scomberomorus commerson, Scomberomorus sp","0302.49.00"],
  [139,"FRESH ANCHOVY","IKAN TERI SEGAR","Engraulis spp","0302.42.00"],
  [140,"FROZEN KAWAKAWA","IKAN TONGKOL BEKU","Euthynnus affinis","0303.49.90"],
  [141,"FROZEN TUNA","IKAN TUNA BEKU","Thunnus sp","0303.49.90"],
  [142,"FRESH TUNA","IKAN TUNA SEGAR","Thunnus sp","0302.39.00"],
  [143,"BOILED MUD CRAB","KEPITING BAKAU REBUS","Scylla sp","0306.93.39"],
  [144,"FROZEN SOFT SHELL CRAB","KEPITING SOKA BEKU","Scylla serrata","0306.14.99"],
  [145,"FROZEN BLOOD COCKLE","KERANG DARA BEKU","Tegillarca granosa","0307.72.00"],
  [146,"FROZEN GREEN MUSSEL","KERANG HIJAU / REMIS BEKU","Perna viridis, Perna spp, Mytillus spp","0307.32.00"],
  [147,"FRESH GREEN MUSSEL","KERANG HIJAU / REMIS SEGAR","Perna viridis, Perna spp, Mytillus spp.","0307.31.20"],
  [148,"SHRIMP CRACKERS","KERUPUK UDANG","-.","1605.29.90"],
  [149,"DRIED STINGRAY SKIN","KULIT IKAN PARI KERING","-.","0511.91.30"],
  [150,"LIVE LOBSTER (HOMARUS)","LOBSTER AIR LAUT - HIDUP","Homarus spp","0306.32.20"],
  [151,"LIVE ROCK LOBSTER","LOBSTER AIR LAUT / BAMBU / MUTIARA / PASIR HIDUP","Palinurus spp., Panulirus spp., Jasus spp","0306.31.20"],
  [152,"FROZEN ROCK LOBSTER","LOBSTER BAMBU / MUTIARA / PASIR BEKU","Panulirus versicolor / P. ornatus / P. homarus","0306.11.90"],
  [153,"FRESH ROCK LOBSTER","LOBSTER BAMBU / MUTIARA / PASIR SEGAR","Panulirus versicolor / P. ornatus / P. homarus","0306.31.30"],
  [154,"DRIED PROCESSED FISH","OLAHAN IKAN KERING","-.","0305.79.90"],
  [155,"PROCESSED CRAB / SWIMMING CRAB","OLAHAN KEPITING / KEPITING REBUS / OLAHAN RAJUNGAN","-.","0306.93.39"],
  [156,"DRIED SEAWEED EUCHEUMA COTTONII","RUMPUT LAUT KERING EUCHEUMA COTTONII","Eucheuma cottonii","1212.21.12"],
  [157,"DRIED SEAWEED EUCHEUMA SPINOSUM","RUMPUT LAUT KERING EUCHEUMA SPINOSUM","Eucheuma spinosum","1212.21.11"],
  [158,"DRIED SEAWEED GRACILARIA","RUMPUT LAUT KERING GRACILARIA SPP.","Gracilaria spp.","1212.21.13"],
  [159,"DRIED SEAWEED OTHER","RUMPUT LAUT KERING LAIN-LAIN","-.","1212.21.90"],
  [160,"FRESH / FROZEN SNAIL","SIPUT SEGAR / BEKU","-.","0307.60.20"],
  [161,"SHARK FIN","SIRIP IKAN HIU","-.","0305.71.10"],
  [162,"FISH ROE","TELUR IKAN","-.","0511.91.10"],
  [163,"FROZEN JELLYFISH","UBUR-UBUR BEKU","Rhopilema spp","0308.30.30"],
  [164,"LIVE JELLYFISH","UBUR-UBUR HIDUP","Rhopilema spp","0308.30.10"],
  [165,"DRIED JELLYFISH","UBUR-UBUR KERING","Rhopilema spp","0308.30.40"],
  [166,"FRESH JELLYFISH","UBUR-UBUR SEGAR","Rhopilema spp","0308.30.20"],
  [167,"FROZEN SHRIMP OTHER","UDANG BEKU / BINTIK / DOGOL / PUTIH / TANPA KEPALA BEKU","Penaeus indicus / Metapenaeus ensis / Penaeus merguiensis","0306.17.90"],
  [168,"FROZEN FRESHWATER PRAWN","UDANG GALAH BEKU","Macrobrachium rosenbergii","0306.17.30"],
  [169,"FRESH FRESHWATER PRAWN","UDANG GALAH SEGAR","Macrobrachium rosenbergii","0306.36.33"],
  [170,"LIVE SLIPPER LOBSTER / MANTIS SHRIMP","UDANG KIPAS HIDUP / UDANG LIPAN HIDUP","Ibacus ciliatus, Thenus orientalis / Mantis shrimp","0306.36.29"],
  [171,"FRESH VANNAMEI SHRIMP","UDANG VANAME SEGAR","Litopenaeus vannamei","0306.36.32"],
  [172,"FRESH TREVALLY / WHITE TREVALLY","IKAN KUWE / IKAN PUTIH / IKAN TRAKULU SEGAR","Caranx ignobilis, Alectis indica, Caranx sexfasciatus","0302.49.00"],
  [173,"CATFISH SEED","BENIH LELE","Clarias sp","0301.99.24"],
  [174,"TILAPIA SEED","BENIH NILA","Oreochromis spp, Tilapia sp","0301.99.24"],
  [175,"PANGASIUS SEED","BENIH PATIN","Pangasius sp","0301.99.24"],
  [176,"ORNAMENTAL SNAKEHEAD","IKAN GABUS HIAS","Channa sp","0301.11.99"],
  [177,"CRAB SHELL","CANGKANG KEPITING","-.","0508.00.20"],
  [178,"LOBSTER SHELL","CANGKANG LOBSTER","-.","0508.00.20"],
  [179,"SWIMMING CRAB SHELL","CANGKANG RAJUNGAN","-.","0508.00.20"],
  [180,"FROZEN CRAB CLAWS","CAPIT KEPITING BEKU","Scylla sp","0306.14.99"],
  [181,"FRESH CRAB CLAWS","CAPIT KEPITING SEGAR","Scylla sp","0306.33.92"],
  [182,"CRAB CLAW MEAT","DAGING CAPIT KEPITING","-.","0306.33.92"],
  [183,"FROZEN MILKFISH MEAT","DAGING IKAN BANDENG BEKU","-.","0304.99.90"],
  [184,"FROZEN TARPON MEAT","DAGING IKAN BULAN-BULAN BEKU","Megalops cyprinoides","0304.99.90"],
  [185,"CRAB MEAT","DAGING KEPITING","-.","0306.33.92"],
  [186,"FROZEN CRAB MEAT","DAGING KEPITING BEKU","-.","0306.14.99"],
  [187,"PROCESSED CRAB MEAT","DAGING KEPITING OLAHAN","-.","1605.10.90"],
  [188,"CRAB / CLAW MEAT","DAGING KEPITING / CAPIT","-.","0306.33.92"],
  [189,"SWIMMING CRAB MEAT","DAGING RAJUNGAN","-.","0306.33.92"],
  [190,"DRIED SHRIMP (EBI)","EBI","-.","0306.95.30"],
  [191,"FROZEN SHRIMP BLACK TIGER NOBASHI SURIMI VACUUM PACK","FROZEN SHRIMP BLACK TIGER NOBASHI SURIMI VACUUM PACK","-.","0306.17.19"],
  [192,"FROZEN GRUNTER","IKAN ARUT BEKU","Pomadasys maculatus","0303.89.19"],
  [193,"FRESH GRUNTER","IKAN ARUT SEGAR","Pomadasys maculatus","0302.89.19"],
  [194,"FRESH STARRY TRIGGERFISH","IKAN AYAM-AYAM SEGAR","Abalistes stellaris","0302.89.19"],
  [195,"FRESH CRIMSON SNAPPER","IKAN BAMBANGAN SEGAR","Lutjanus erythropterus","0302.89.19"],
  [196,"DRIED MILKFISH (WHOLE)","IKAN BANDENG KERING (UTUH)","Chanos chanos","0305.59.29"],
  [197,"FRESH MILKFISH (0302.89.19)","IKAN BANDENG SEGAR","Chanos chanos","0302.89.19"],
  [198,"FRESH BONELESS MILKFISH","IKAN BANDENG TANPA DURI SEGAR","Chanos chanos","0304.49.00"],
  [199,"RABBITFISH","IKAN BARONANG","Siganus canaliculatus","0302.89.19"],
  [200,"FROZEN RABBITFISH","IKAN BARONANG BEKU","Siganus canaliculatus","0303.89.19"],
  [201,"FRESH RABBITFISH","IKAN BARONANG SEGAR","Siganus canaliculatus","0302.89.19"],
  [202,"FROZEN MULLET","IKAN BELANAK BEKU","Mugil cephalus","0303.89.19"],
  [203,"FRESH MULLET","IKAN BELANAK SEGAR","Mugil cephalus","0302.89.19"],
  [204,"GOATFISH","IKAN BIJI NANGKA","Upeneus moluccensis","0302.89.19"],
  [205,"TARPON","IKAN BULAN-BULAN","Megalops cyprinoides","0302.89.19"],
  [206,"FRESH SKIPJACK TUNA","IKAN CAKALANG SEGAR","Katsuwonus pelamis","0302.33.00"],
  [207,"FROZEN GOLDBAND GOATFISH","IKAN CIKO BEKU","Upeneus moluccensis","0303.89.19"],
  [208,"FRESH GOLDBAND GOATFISH","IKAN CIKO SEGAR","Upeneus moluccensis","0302.89.19"],
  [209,"WILD BETTA FISH","IKAN CUPANG ALAM","Betta antuta","0301.11.99"],
  [210,"FROZEN YELLOWTAIL FUSILIER","IKAN EKOR KUNING BEKU","Caesio xanthonota","0303.89.19"],
  [211,"FRESH YELLOWTAIL FUSILIER","IKAN EKOR KUNING SEGAR","Caesio xanthonota","0302.89.19"],
  [212,"FROZEN GREEN JOBFISH","IKAN GUNTUR BEKU","Aprion virescens","0303.89.19"],
  [213,"FRESH GREEN JOBFISH","IKAN GUNTUR SEGAR","Aprion virescens","0302.89.19"],
  [214,"FRESH SWEETLIPS","IKAN KACI-KACI SEGAR","Plectorhinchus albovittatus, Plectorhinchus vittatus","0302.89.19"],
  [215,"FROZEN SNAPPER","IKAN KAKAP BEKU","Lutjanidae","0303.89.19"],
  [216,"FRESH BLUBBERLIP SNAPPER","IKAN KAKAP GAGA / MARPISANG SEGAR","Lutjanus rivulatus","0302.89.19"],
  [217,"FRESH BLACK SNAPPER","IKAN KAKAP HITAM SEGAR","Lutjanus sp","0302.89.19"],
  [218,"FRESH CRIMSON SNAPPER (0302.89.19)","IKAN KAKAP MERAH SEGAR","Lutjanus erythropterus","0302.89.19"],
  [219,"FRESH SNAPPER","IKAN KAKAP SEGAR","Lutjanidae","0302.89.19"],
  [220,"FRESH PARROTFISH","IKAN KAKATUA SEGAR","Scarus croicensis, Scarus sp","0302.89.19"],
  [221,"FRESH ORIENTAL SWEETLIPS","IKAN KANEKE SEGAR","Plectorhinchus albovittatus, Plectorhinchus vittatus","0302.89.19"],
  [222,"FRESH EMPEROR FISH","IKAN KATAMBA SEGAR","Lethrinus lentjan, Lethrinus sp","0302.89.19"],
  [223,"FROZEN INDIAN MACKEREL","IKAN KEMBUNG BEKU","Rastrelliger sp","0303.59.10"],
  [224,"FRESH INDIAN MACKEREL","IKAN KEMBUNG SEGAR","Rastrelliger sp","0302.49.00"],
  [225,"FRESH GIANT GROUPER (KARATONG)","IKAN KERAPU KARATONG SEGAR","Epinephelus lanceolatus","0302.89.11"],
  [226,"FRESH GIANT GROUPER (KERTANG)","IKAN KERAPU KERTANG SEGAR","Epinephelus lanceolatus","0302.89.11"],
  [227,"FRESH LEOPARD CORAL GROUPER","IKAN KERAPU SUNU SEGAR","Plectropomus leopardus","0302.89.11"],
  [228,"DRIED THIN BOMBAY DUCK","IKAN KERING TIPIS","Harpadon nehereus","0305.59.29"],
  [229,"FRESH THREADFIN","IKAN KURAU / KURO / SENANGIN SEGAR","Filimanus perplexa, Filimanus xanthonema, Eleutheronema tetradactylum","0302.89.19"],
  [230,"FROZEN SCAD","IKAN LAYANG BEKU","Decapterus sp","0303.59.90"],
  [231,"FRESH SCAD","IKAN LAYANG SEGAR","Decapterus sp","0302.49.00"],
  [232,"FRESH CATFISH","IKAN LELE SEGAR","Clarias sp","0302.72.90"],
  [233,"DRIED SEA CATFISH","IKAN MANYUNG KERING","Arius thalassinus","0305.59.29"],
  [234,"FROZEN MANGROVE RED SNAPPER","IKAN MERAH BEKU","Lutjanus argentimaculatus","0303.89.18"],
  [235,"FRESH MANGROVE RED SNAPPER","IKAN MERAH SEGAR","Lutjanus argentimaculatus","0302.89.18"],
  [236,"FROZEN NILE TILAPIA","IKAN NILA BEKU","Tilapia sp, Oreochromis sp","0303.23.00"],
  [237,"FRESH NILE TILAPIA","IKAN NILA SEGAR","Tilapia sp, Oreochromis sp","0302.71.00"],
  [238,"DRIED SEA CATFISH (OTEK)","IKAN OTEK KERING","Plicofollis tonggol","0305.59.29"],
  [239,"FRESH WHIPRAY","IKAN PARI MACAN SEGAR","Dasyatis sp.","0302.89.19"],
  [240,"DRIED BOMBAY DUCK (PEPIJA)","IKAN PEPIJA KERING","Harpadon nehereus","0305.59.29"],
  [241,"FRESH ELONGATE ILISHA","IKAN PUPUT SEGAR","Ilisha elongata","0302.89.19"],
  [242,"FRESH WHITE TREVALLY","IKAN PUTIH SEGAR","Caranx ignobilis, Alectis indica, Caranx sexfasciatus","0302.49.00"],
  [243,"FROZEN MAHSEER","IKAN SEMAH BEKU","Tor douronensis, Tor sp","0303.89.29"],
  [244,"FRESH MAHSEER","IKAN SEMAH SEGAR","Tor douronensis, Tor sp","0302.89.29"],
  [245,"FRESH SICKLEFISH","IKAN TAPI TAPI SEGAR","Drepane punctata","0302.89.16"],
  [246,"FROZEN BOILED MUD CRAB","KEPITING BAKAU REBUS BEKU","Scylla sp","0306.14.99"],
  [247,"ORNAMENTAL CRAB","KEPITING HIAS","-.","0306.33.91"],
  [248,"LIVE SOFT SHELL CRAB","KEPITING SOKA HIDUP","Scylla serrata","0306.33.91"],
  [249,"FRESH SOFT SHELL CRAB","KEPITING SOKA SEGAR","Scylla serrata","0306.33.92"],
  [250,"FROZEN BAMBOO LOBSTER","LOBSTER BAMBU BEKU","Panulirus versicolor","0306.11.90"],
  [251,"LIVE BAMBOO LOBSTER","LOBSTER BAMBU HIDUP","Panulirus versicolor","0306.31.20"],
  [252,"FRESH BAMBOO LOBSTER","LOBSTER BAMBU SEGAR","Panulirus versicolor","0306.31.30"],
  [253,"FROZEN ORNATE SPINY LOBSTER","LOBSTER MUTIARA BEKU","Panulirus ornatus","0306.11.90"],
  [254,"LIVE ORNATE SPINY LOBSTER","LOBSTER MUTIARA HIDUP","Panulirus ornatus","0306.31.20"],
  [255,"FRESH ORNATE SPINY LOBSTER","LOBSTER MUTIARA SEGAR","Panulirus ornatus","0306.31.30"],
  [256,"FROZEN SCALLOPED SPINY LOBSTER","LOBSTER PASIR BEKU","Panulirus homarus","0306.11.90"],
  [257,"LIVE SCALLOPED SPINY LOBSTER","LOBSTER PASIR HIDUP","Panulirus homarus","0306.31.20"],
  [258,"FRESH SCALLOPED SPINY LOBSTER","LOBSTER PASIR SEGAR","Panulirus homarus","0306.31.30"],
  [259,"PROCESSED CRAB","OLAHAN KEPITING","-.","0306.93.39"],
  [260,"BOILED CRAB","OLAHAN KEPITING (KEPITING REBUS)","-.","0306.93.39"],
  [261,"PROCESSED SWIMMING CRAB","OLAHAN RAJUNGAN","-.","0306.93.39"],
  [262,"LIVE SWIMMING CRAB","RAJUNGAN HIDUP","Portunus pelagicus","0306.33.91"],
  [263,"FRESH SWIMMING CRAB","RAJUNGAN SEGAR","Portunus pelagicus","0306.33.92"],
  [264,"TUDAI (BLOOD COCKLE)","TUDAI","Tegillarca granosa","0307.71.20"],
  [265,"FROZEN SHRIMP","UDANG BEKU","-.","0306.17.90"],
  [266,"FROZEN INDIAN WHITE PRAWN","UDANG BINTIK BEKU","Penaeus indicus","0306.17.90"],
  [267,"FRESH INDIAN WHITE PRAWN","UDANG BINTIK SEGAR","Penaeus indicus","0306.36.39"],
  [268,"FROZEN GREASYBACK SHRIMP","UDANG DOGOL BEKU","Metapenaeus ensis","0306.17.90"],
  [269,"FROZEN HEADLESS GREASYBACK SHRIMP","UDANG DOGOL BEKU TANPA KEPALA","Metapenaeus ensis","0306.17.90"],
  [270,"FRESH GREASYBACK SHRIMP","UDANG DOGOL SEGAR","Metapenaeus ensis","0306.36.39"],
  [271,"DRIED SHRIMP (0306.99.39)","UDANG KERING","-.","0306.95.30"],
  [272,"LIVE SLIPPER LOBSTER","UDANG KIPAS HIDUP","Ibacus ciliatus, Thenus orientalis","0306.36.29"],
  [273,"LIVE MANTIS SHRIMP","UDANG LIPAN HIDUP","Mantis shrimp","0306.36.29"],
  [274,"FRESH MANTIS SHRIMP","UDANG LIPAN SEGAR","Mantis shrimp","0306.36.39"],
  [275,"DRIED PASTE SHRIMP (PAPAI)","UDANG PAPAI KERING","Mysis relicta, Acetes indicus","0306.99.39"],
  [276,"FRESH PASTE SHRIMP (PAPAI)","UDANG PAPAI SEGAR","Mysis relicta, Acetes indicus","0306.36.39"],
  [277,"FROZEN WHITE SHRIMP","UDANG PUTIH BEKU","Penaeus merguiensis","0306.17.90"],
  [278,"FROZEN VANNAMEI SHRIMP, OTHER FORMS","UDANG VANAME BEKU, BENTUK LAIN","Litopenaeus vannamei","0306.17.29"],
  [279,"FROZEN HEADLESS VANNAMEI SHRIMP WITH TAIL","UDANG VANAME BEKU TANPA KEPALA, DENGAN EKOR","Litopenaeus vannamei","0306.17.21"],
  [280,"FROZEN HEADLESS VANNAMEI SHRIMP WITHOUT TAIL","UDANG VANAME BEKU TANPA KEPALA DAN TANPA EKOR","Litopenaeus vannamei","0306.17.22"],
  [281,"FROZEN OTHER LITOPENAEUS SHRIMP","UDANG LITOPENAEUS LAINNYA BEKU","Litopenaeus spp. (other than L. vannamei)","0306.17.90"],
  [282,"DRIED WHITE SHRIMP","UDANG PUTIH KERING","Penaeus merguiensis","0306.95.30"],
  [283,"DRIED VANNAMEI SHRIMP","UDANG VANAME KERING","Litopenaeus vannamei","0306.95.30"],
  [284,"DRIED OTHER LITOPENAEUS SHRIMP","UDANG LITOPENAEUS LAINNYA KERING","Litopenaeus spp. (other than L. vannamei)","0306.95.30"],
  [285,"FRESH OR CHILLED WHITE SHRIMP","UDANG PUTIH SEGAR ATAU DINGIN","Penaeus merguiensis","0306.36.39"],
  [286,"FRESH OR CHILLED VANNAMEI SHRIMP","UDANG VANAME SEGAR ATAU DINGIN","Litopenaeus vannamei","0306.36.32"],
  [287,"FRESH OR CHILLED OTHER LITOPENAEUS SHRIMP","UDANG LITOPENAEUS LAINNYA SEGAR ATAU DINGIN","Litopenaeus spp. (other than L. vannamei)","0306.36.39"],
  [288,"DRIED PASTE SHRIMP (REBON/PAPAI)","UDANG REBON / PAPAI KERING","Mysis relicta, Acetes indicus","0306.99.39"],
  [289,"FROZEN HEADLESS SHRIMP","UDANG TANPA KEPALA BEKU","-.","0306.17.90"],
  [290,"WHITE FROZEN SHRIMP","WHITE FROZEN SHRIMP","Penaeus merguiensis, Litopenaeus vannamei, Litopenaeus sp","0306.17.90"],
  [291,"YELLOW FROZEN SHRIMP (0306.19.00)","YELLOW FROZEN SHRIMP","Penaeus indicus","0306.17.90"]
];

/* =====================================================
 * Catatan pemeriksaan untuk nomor daftar terbaru.
 *
 * Kompatibel dengan hs-ui.js versi terakhir yang membaca
 * HS_NAMA_CATATAN.
 *
 * Catatan tidak mengganti kode pada HS_NAMA_RAW.
 * Baris tanpa catatan bukan berarti otomatis terverifikasi.
 * ===================================================== */

const HS_NAMA_CATATAN = (() => {
  const catatan = {};

  function tambah(nomor, pesan) {
    nomor.forEach((no) => {
      catatan[no] = catatan[no]
        ? catatan[no] + ' ' + pesan
        : pesan;
    });
  }

  tambah([1],
    'Pastikan bagian produk dan jenis ikannya. Tabel membedakan ' +
    'perut cod pada 0305.72.11 dan perut ikan lainnya pada 0305.72.19. ' +
    'Istilah fish maw/gelembung renang/perut perlu dicocokkan dengan barang.'
  );

  tambah([10,13],
    'Frasa other than berarti mengecualikan spesies yang disebut sesudahnya. ' +
    'Jangan memilih baris ini untuk L. malabaricus atau L. argentimaculatus. ' +
    'Pencarian teks sederhana dapat tetap menampilkannya karena nama spesies ' +
    'tersebut tertulis di dalam uraian pengecualian.'
  );

  tambah([17,197],
    'Kandidat mengikuti kelompok ikan laut lainnya. Tabel tidak memberi ' +
    'baris khusus bandeng segar. Pastikan dasar pemilihan subpos sesuai barang.'
  );

  tambah([18,198],
    'Kode yang dipilih berada pada kelompok fillet. Tanpa duri tidak ' +
    'otomatis berarti fillet. Pastikan apakah barang benar-benar fillet, ' +
    'ikan utuh yang dibuang tulangnya, atau daging ikan lainnya.'
  );

  tambah([25],
    'Nama Inggris menyebut FILLET, tetapi 0304.59.00 adalah kelompok ' +
    'daging ikan lainnya, segar/dingin. Jika benar fillet Mene maculata, ' +
    'periksa 0304.49.00 pada Tabel 3 halaman 34.'
  );

  tambah([26],
    'Kandidat 0304.89.90 mengikuti bentuk fillet beku. ' +
    'Jika daging lainnya bukan fillet, periksa 0304.99.90.'
  );

  tambah([30],
    'Nama Inggris menyebut FROZEN, sedangkan nama Indonesia masih ' +
    'memuat kata FRESH. Rapikan label setelah kondisi barang dikonfirmasi.'
  );

  tambah([37,67,115,120,121,126,127,196,228,233,238,240],
    'Kandidat ini mengikuti ikan laut dikeringkan, bukan fillet, dan tidak diasapi. ' +
    'Jika bentuknya fillet, diasapi atau diolah lebih lanjut, pemetaannya perlu ditinjau.'
  );

  tambah([40],
    'Kandidat mengikuti telur ikan beku dalam kelompok bagian ikan yang ' +
    'dapat dimakan. Periksa tujuan penggunaan dan kondisi produk.'
  );

  tambah([43,246],
    'Perjelas bercangkang atau berupa daging, metode pengolahan dan kemasan. ' +
    'Krustasea bercangkang yang dikukus/direbus dapat tetap berada pada pos 03.06, ' +
    'sedangkan olahan lain perlu diperiksa terhadap pos 16.05. ' +
    'Jangan otomatis memakai 0306.14.99 untuk seluruh kepiting masak beku.'
  );

  tambah([44,97,144,180],
    'Scylla termasuk Portunidae. Tabel 3 halaman 42 mencantumkan ' +
    'kepiting beku keluarga Portunidae pada 0306.14.91. ' +
    'Pemetaan ke 0306.14.99 perlu diperiksa, terutama bila barang mentah ' +
    'beku dan tidak diasapi.'
  );

  tambah([46],
    'Jika udang windu beku tanpa kepala, tabel menyediakan 0306.17.11. ' +
    '0306.17.19 merupakan subkelompok lain-lain pada udang windu beku.'
  );

  tambah([48,190,271,282,283,284],
    'Periksa jenis produk dan kemasannya. 0306.95.30 berada di luar ' +
    'subkelompok dalam kemasan kedap udara untuk penjualan eceran. ' +
    'Jangan dipakai otomatis untuk seluruh kemasan udang kering.'
  );

  tambah([79,80],
    'Tabel secara khusus menyebut Sphyraena barracuda pada ' +
    '0302.89.16 dan 0303.89.16. Penulisan Sphyraena sp. belum ' +
    'memastikan spesies tersebut.'
  );

  tambah([82],
    'Nama Inggris menyebut FROZEN dan kodenya kelompok beku, tetapi ' +
    'nama Indonesia masih menyebut SEGAR. Konfirmasi kondisi barang ' +
    'lalu sesuaikan labelnya.'
  );

  tambah([84],
    'Penaeus baru menunjukkan genus, dan kondisi barang belum disebutkan. ' +
    '0306.36.39 adalah subkelompok segar/dingin. Pastikan spesies dan kondisi.'
  );

  tambah([85],
    'Caranx ignobilis dikenal sebagai giant trevally/kuwe, bukan queenfish. ' +
    'Nama Inggris perlu diselaraskan dengan identitas komoditas.'
  );

  tambah([86],
    'Betta spp. belum menentukan spesies. Tabel mempunyai subpos khusus ' +
    'cupang aduan Betta splendens pada 0301.11.93. ' +
    '0301.11.99 untuk ikan hias air tawar lainnya.'
  );

  tambah([88,89],
    'Nama ikan masih terlalu umum. Beberapa jenis ikan kering memiliki ' +
    'subpos khusus, misalnya kelompok 0305.52 atau 0305.54. ' +
    'Identifikasi jenis sebelum memilih kode lain-lain.'
  );

  tambah([91],
    'Kandidat ini mengikuti benih Cyprinus carpio pada kelompok ikan hidup lainnya. ' +
    'Jika komoditas diperdagangkan sebagai ikan hias, periksa kelompok ikan hias.'
  );

  tambah([94],
    'Hillstream loaches merupakan nama kelompok umum, bukan identifikasi spesies. ' +
    'Pastikan barang merupakan ikan hias air tawar hidup sesuai uraian subpos.'
  );

  tambah([95,177,178,179],
    'Periksa tingkat pengerjaan cangkang. Cangkang yang tidak dikerjakan ' +
    'atau dikerjakan sederhana berbeda cakupannya dari barang kerajinan ' +
    'yang telah dikerjakan lebih lanjut.'
  );

  tambah([102],
    'Daging ikan beku lainnya masih memerlukan identifikasi jenis dan bentuk. ' +
    'Periksa dahulu subpos khusus dalam kelompok 0304.9 sebelum memakai 0304.99.90.'
  );

  tambah([104],
    '0304.48.00 adalah fillet pari/skates segar atau dingin. ' +
    'Jika barang berupa daging pari lainnya, bukan fillet, ' +
    'periksa 0304.57.00 pada Tabel 3 halaman 34.'
  );

  tambah([105],
    'Kandidat mengikuti sebutan FILLET pada nama Inggris. ' +
    'Jika bentuknya daging lainnya bukan fillet, periksa subpos yang sesuai.'
  );

  tambah([106],
    'Nama menyebut FILLET, tetapi 0304.51.00 berada pada kelompok ' +
    'daging ikan lainnya segar/dingin. Untuk fillet, pisahkan jenis: ' +
    'tilapia 0304.31.00, catfish yang dicakup tabel 0304.32.00, ' +
    'dan jenis lain dalam kelompok tersebut perlu diperiksa terhadap 0304.39.00.'
  );

  tambah([107,275,276,288],
    'Entri mencampurkan Mysis dan Acetes. Pastikan identitas organisme, ' +
    'kondisi dan kemasan. Jangan menyamakan seluruh papai/rebon ' +
    'ke satu kode hanya berdasarkan nama dagangnya.'
  );

  tambah([108,186],
    'Identifikasi keluarga kepiting. Tabel membedakan kepiting beku ' +
    'Portunidae 0306.14.91, Lithodidae 0306.14.92, ' +
    'Oregoniidae 0306.14.93 dan lainnya 0306.14.99. ' +
    'Jenis yang belum diketahui tidak otomatis masuk lain-lain.'
  );

  tambah([112,118],
    'Kelompok kode ini mensyaratkan ikan dikeringkan, diasinkan maupun tidak, ' +
    'tetapi tidak diasapi. Frasa kering ATAU asin dapat mencakup ikan asin ' +
    'yang tidak dikeringkan. Untuk kondisi tersebut, periksa kelompok 0305.6.'
  );

  tambah([113,116,119],
    'Kandidat mengikuti fillet dikeringkan, diasinkan atau dalam air garam, ' +
    'tetapi tidak diasapi. Jika diasapi, periksa subpos yang berbeda.'
  );

  tambah([133],
    'Pangasius sp. belum menentukan spesies. Tabel memiliki kode ' +
    '0302.72.10 khusus Pangasius pangasius. ' +
    '0302.72.90 tidak boleh otomatis dipakai untuk seluruh Pangasius.'
  );

  tambah([140],
    'Pemetaan perlu diperiksa: Euthynnus affinis/Kawakawa tercantum ' +
    'dalam kelompok ikan beku pada halaman 29-30 yang mempunyai subpos ' +
    'lain-lain 0303.59.90, bukan kelompok tuna Thunnus pada 0303.49.90.'
  );

  tambah([141,142],
    'Thunnus sp. belum menentukan spesies tuna. Tabel membedakan ' +
    'albacore, sirip kuning, mata besar, sirip biru dan lainnya. ' +
    'Jangan otomatis memilih subpos lain-lain karena spesies belum diketahui.'
  );

  tambah([143,155,259,260,261],
    'Perjelas jenis kepiting, bercangkang atau daging, cara pengolahan, ' +
    'kondisi beku/nonbeku dan kemasan. Pos 03.06 dan 16.05 memiliki ' +
    'cakupan berbeda. 0306.93.39 bukan kode umum untuk seluruh olahan kepiting.'
  );

  tambah([148],
    'Kerupuk udang memerlukan pemeriksaan komposisi dan bentuk produk. ' +
    'Jangan otomatis memasukkannya sebagai olahan udang pos 16.05.'
  );

  tambah([149],
    'Pastikan produk sesuai cakupan kulit ikan pos 05.11. ' +
    'Produk pangan kulit ikan yang telah diolah perlu diperiksa terpisah.'
  );

  tambah([154],
    '0305.79.90 berada dalam kelompok sisa/bagian ikan yang dapat dimakan. ' +
    'Olahan ikan kering belum menjelaskan jenis, bagian dan prosesnya. ' +
    'Kode ini bukan kode umum untuk seluruh olahan ikan kering.'
  );

  tambah([156,157,158],
    'Kandidat mengikuti rumput laut layak untuk konsumsi manusia, ' +
    'dikeringkan tetapi tidak ditumbuk. Pastikan bentuk dan penggunaannya.'
  );

  tambah([159],
    'Pastikan jenis, bentuk dan penggunaan rumput laut. ' +
    'Jika layak konsumsi manusia dan dikeringkan tetapi tidak ditumbuk, ' +
    'periksa kelompok 1212.21.1, termasuk 1212.21.19. ' +
    '1212.21.90 bukan pilihan otomatis untuk seluruh rumput laut kering lainnya.'
  );

  tambah([160],
    '0307.60.20 khusus siput selain siput laut, segar/dingin/beku. ' +
    'Identifikasi jenis dan habitatnya sebelum menggunakan kode ini.'
  );

  tambah([161],
    '0305.71.10 khusus sirip hiu dikeringkan atau diasapi. ' +
    'Sirip segar, beku atau olahan mempunyai kelompok berbeda.'
  );

  tambah([162],
    'Pastikan telur untuk konsumsi manusia atau tujuan lain, serta kondisinya. ' +
    '0511.91.10 tidak boleh digunakan sebagai kode umum seluruh telur ikan.'
  );

  tambah([170,272,273,274],
    'Pastikan identitas udang kipas/lobster dan mantis shrimp. ' +
    'Nama dagang udang tidak cukup untuk menentukan cakupan ' +
    'udang/udang besar atau krustasea lainnya pada tabel.'
  );

  tambah([172,242],
    'Entri menggabungkan Caranx dan Alectis. Kelompok induk ' +
    '0302.49.00 menyebut Caranx spp.; cakupannya tidak boleh ' +
    'diperluas otomatis ke Alectis tanpa pemeriksaan klasifikasi.'
  );

  tambah([182,185,188,189],
    'Kode 0306.33.92 mengacu pada kepiting segar atau dingin. ' +
    'Pastikan barang mentah, tidak beku, dan jenis kepiting sesuai cakupannya. ' +
    'Daging matang/olahan perlu diperiksa terpisah.'
  );

  tambah([183,184],
    'Kandidat mengikuti daging ikan beku lainnya, bukan fillet. ' +
    'Jika berbentuk fillet, periksa 0304.89.90 dan subpos khusus yang relevan.'
  );

  tambah([187],
    'Periksa keluarga kepiting, metode pengolahan dan kemasan. ' +
    'Kelompok 1605.10 memisahkan beberapa produk dalam kemasan kedap udara ' +
    'untuk penjualan eceran dari subkelompok lain-lain.'
  );

  tambah([191],
    'Uraian mencampurkan nobashi dan surimi. Pastikan bentuk produk, ' +
    'bagian kepala/ekor, bahan tambahan dan pengolahannya. ' +
    'Kemasan vakum saja tidak menentukan klasifikasi.'
  );

  tambah([199,204,205],
    'Kode yang dicantumkan berada pada kelompok ikan segar atau dingin. ' +
    'Nama barang belum menyatakan kondisinya. Pastikan kondisi sebelum digunakan.'
  );

  tambah([209],
    'Kandidat ini untuk Betta antuta hidup sebagai ikan hias air tawar. ' +
    'Bukan subpos khusus cupang aduan Betta splendens.'
  );

  tambah([215,217,219],
    'Identifikasi spesies kakap. Tabel menyediakan kode khusus ' +
    'Lutjanus argentimaculatus pada 0302.89.18 atau 0303.89.18. ' +
    'Penulisan genus/famili saja belum memastikan subpos lain-lain.'
  );

  tambah([223],
    '0303.59.10 pada tabel menyebut Rastrelliger kanagurta dan Rastrelliger faughni. ' +
    'Penulisan Rastrelliger sp. belum memastikan salah satu spesies tersebut.'
  );

  tambah([239],
    'Pemetaan pari segar ke 0302.89.19 perlu diperiksa. ' +
    'Tabel menyediakan kelompok pari dan skates pada 0302.82.00. ' +
    'Cocokkan identitas spesies dan cakupan uraian tarif.'
  );

  tambah([247],
    'Pastikan jenis dan kondisi kepiting. Tabel membedakan blue crab/snow crab ' +
    'dari kepiting lainnya. Nama kepiting hias saja belum cukup.'
  );

  tambah([264],
    '0307.71.20 mengikuti kondisi segar atau dingin. ' +
    'Jika tudai/kerang darah masih hidup, periksa 0307.71.10; ' +
    'jika beku, periksa 0307.72.00.'
  );

  tambah([265,289],
    'Identifikasi jenis udang. Tabel mempunyai subpos khusus udang air dingin, ' +
    'windu, vaname dan galah. Jenis yang belum diketahui tidak otomatis ' +
    'masuk udang lainnya pada 0306.17.90.'
  );

  tambah([271],
    'Kode di dalam nama Inggris masih 0306.99.39, sedangkan kolom kode berisi ' +
    '0306.95.30. Setelah pemetaan diverifikasi, samakan label agar tidak membingungkan.'
  );

  tambah([281,284,287],
    'Frasa other than L. vannamei berarti BUKAN udang vaname. ' +
    'Jika baris ini muncul saat mencari vaname, jangan menganggapnya ' +
    'sebagai pemetaan vaname hanya karena nama tersebut tertulis dalam pengecualian.'
  );

  tambah([290],
    'Entri masih mencampurkan Penaeus merguiensis dan Litopenaeus vannamei. ' +
    'Vaname beku mempunyai subpos khusus 0306.17.21, 0306.17.22 atau ' +
    '0306.17.29 sesuai bentuknya. Gunakan entri spesifik, bukan satu kode ' +
    '0306.17.90 untuk semua jenis yang tercantum.'
  );

  tambah([291],
    'Kode di dalam nama Inggris masih 0306.19.00, sedangkan kolom kode berisi ' +
    '0306.17.90. Setelah pemetaan diverifikasi, samakan labelnya.'
  );

  return catatan;
})();