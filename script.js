const menuData = {
    "brand": "Lumi Coffee",
    "theme": {
        "primaryColor": "#cfa889",
        "secondaryColor": "#f3e2d4",
        "style": "minimal coffee tone",
        "logoText": "Lumi Coffee & More"
    },
    "menu": [
        {
            "category": "Kampanya",
            "items": [
                {
                    "name": "Tatlı Alana Kahve Bedava",
                    "price": 0,
                    "image": "https://images.pexels.com/photos/14630365/pexels-photo-14630365.jpeg?auto=compress&cs=tinysrgb&w=600",
                    "description": "",
                    "detailedDescription": "Herhangi bir tatlı siparişinizle kahveniz bizden!"
                }
            ]
        },
        {
            "category": "Frozen",
            "items": [
                { "name": "Karpuz Çilek Frozen", "price": 170, "image": "https://images.pexels.com/photos/2103949/pexels-photo-2103949.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Karpuz ve çilek püresi ile hazırlanan serinletici frozen.", "detailedDescription": "Taptaze karpuz ve çilek püresinin doğal canlılığıyla hazırlanan bu frozen, sıcak günlerde ferah bir mola sunmak için sevgi ve profesyonellikle hazırlanır. Buzlu yapısı sayesinde her yudumda serinlik ve tazelik hissi verir." },
                { "name": "Çilek Frozen", "price": 170, "image": "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Taze çilek püresi ve buz ile yapılmış ferah içecek.", "detailedDescription": "Özenle seçilen çileklerin pürüzsüz püresiyle hazırlanan bu frozen, tatlı ve ferah lezzet arayanlar için hassasiyet ve sevgiyle hazırlanmış bir yaz klasiğidir." },
                { "name": "Çarkıfelek Frozen", "price": 170, "image": "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Passion fruit aromalı tropik frozen.", "detailedDescription": "Çarkıfelek meyvesinin egzotik aromasını buzlu kıvamla buluşturan bu tat, ferahlığı profesyonellik ve sevgiyle harmanlayan özel bir içecektir." },
                { "name": "Orman Meyveli Frozen", "price": 170, "image": "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Böğürtlen, yaban mersini ve frambuaz karışımlı frozen.", "detailedDescription": "Böğürtlen, frambuaz ve yaban mersinin derin aromalarını taşıyan bu frozen, doğal meyve lezzetlerini sevgiyle bir araya getirir ve özel bir ferahlık sunar." },
                { "name": "Mango Frozen", "price": 170, "image": "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Mango püresiyle hazırlanan tropik frozen.", "detailedDescription": "Olgun mango püresinin tropik tatlılığıyla hazırlanan bu frozen, hem nefis aroması hem de özenli yapımıyla keyifli bir yaz serinliği sunar." }
            ]
        },
        {
            "category": "Soğuk İçecekler",
            "items": [
                { "name": "Limonata", "price": 120, "image": "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Taze limon suyu ile hazırlanan klasik limonata.", "detailedDescription": "Taze sıkılmış limonlarla hazırlanan klasik limonatamız, doğal ferahlığı sevgimiz ve profesyonelliğimizle buluşturan eşsiz bir lezzettir." },
                { "name": "Karpuz Çilek Limonata", "price": 135, "image": "https://images.pexels.com/photos/2103949/pexels-photo-2103949.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Limonata, karpuz ve çilek karışımı.", "detailedDescription": "Karpuz ve çileğin doğal tatlılığı, limonatanın canlı asiditesiyle sevgiyle harmanlanarak özenle hazırlanmış benzersiz bir yaz içeceği sunar." },
                { "name": "Çilek Limonata", "price": 135, "image": "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Taze çilek püresi ile zenginleştirilmiş limonata.", "detailedDescription": "Doğal çilek tadının limonata ile birleştiği bu içecek, ferahlığı ve tatlılığı mükemmel dengede sunmak için özenle hazırlanır." },
                { "name": "Naneli Limonata", "price": 135, "image": "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Nane yaprakları ile hazırlanmış ferah limonata.", "detailedDescription": "Taze nane yapraklarının canlı aromasıyla hazırlanmış bu limonata, her anınıza ferahlık katmak için sevgiyle üretilir." },
                { "name": "Mango Limonata", "price": 135, "image": "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Mango aromalı limonata.", "detailedDescription": "Tropik mango aroması ile limonatanın ferahlığını birleştiren bu içecek, profesyonel bir denge ile hazırlanmış özel bir karışımdır." },
                { "name": "Ice Tea", "price": 110, "image": "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Siyah çay bazlı soğuk çay.", "detailedDescription": "Demlenmiş çayın taze tadını koruyarak hazırlanan bu Ice Tea, hafif aromasıyla sevgi ve ustalıkla sunulan bir ferahlık kaynağıdır." },
                { "name": "Pepsi", "price": 110, "image": "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Gazlı içecek.", "detailedDescription": "Klasik ve enerjik tadıyla serinletici bir içecek deneyimi." },
                { "name": "Meyve Suyu", "price": 100, "image": "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Karışık meyve aromalı içecek.", "detailedDescription": "Doğal meyve aromalarını taşıyan hafif ve ferahlatıcı içim." },
                { "name": "Yedigün", "price": 110, "image": "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Portakal aromalı gazlı içecek.", "detailedDescription": "Portakal tadının enerjik ve canlı bir yorumunu sunar." },
                { "name": "Sade Soda", "price": 65, "image": "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Doğal maden sodası.", "detailedDescription": "Doğal mineralli yapısıyla hafif ve ferah bir içim sunar." },
                { "name": "Meyveli Soda", "price": 75, "image": "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Meyve aromalı gazlı içecek.", "detailedDescription": "Hafif tatlı meyve aromalarıyla canlandırıcı bir soda deneyimi." },
                { "name": "Churchill", "price": 90, "image": "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Soda, limon ve tuz karışımı.", "detailedDescription": "Soda, limon ve tuzun dengeli bir birleşimiyle hazırlanan ferahlatıcı karışım." },
                { "name": "Redbull", "price": 120, "image": "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Enerji içeceği.", "detailedDescription": "Enerjiye ihtiyaç duyanlar için güçlü ve dinamik bir içim." },
                { "name": "Ayran", "price": 55, "image": "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yoğurt, su ve tuz.", "detailedDescription": "Doğal yoğurt ile hazırlanan ayran, tazelik ve hafiflik arayanlara geleneksel bir dokunuş sunar." },
                { "name": "Su", "price": 35, "image": "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Doğal içme suyu.", "detailedDescription": "Saf ve doğal içme suyu." }
            ]
        },
        {
            "category": "Lumi Özel",
            "items": [
                { "name": "Kısır", "price": 130, "image": "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "İnce bulgur, salça ve baharatlarla hazırlanan geleneksel lezzet.", "detailedDescription": "İnce bulgurun taze yeşillikler ve baharatlarla sevgi içinde yoğrulduğu bu özel Lumi yorumlu kısır, geleneksel tadı profesyonel bir dokunuşla sunar." },
                { "name": "Yaprak Sarması", "price": 220, "image": "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Asma yaprağına sarılı pirinçli iç harç.", "detailedDescription": "Özenle seçilen asma yaprakları ve sevgiyle hazırlanan iç harcıyla sıcak ve geleneksel bir tat sunan yaprak sarması." },
                { "name": "Kıymalı Lahana Sarması", "price": 250, "image": "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kıymalı ve pirinçli iç harçla hazırlanmış lahana sarması.", "detailedDescription": "Lahana yapraklarının kıymalı iç harçla buluştuğu bu yemek, Lumi Coffee’nin sıcaklık ve profesyonellik anlayışıyla hazırlanır." },
                { "name": "Mercimek Köftesi", "price": 130, "image": "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kırmızı mercimek ve ince bulgur ile hazırlanmış köfte.", "detailedDescription": "Kırmızı mercimek ve ince bulgurun baharatlarla harmanlandığı, sevgiyle yoğrulan hafif ve doyurucu bir tat." },
                { "name": "Makarna Salatası", "price": 130, "image": "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yoğurtlu, garnitürlü makarna salatası.", "detailedDescription": "Garnitür ve özel soslarla zenginleştirilen bu makarna salatası, kremsi dokusuyla özenle hazırlanır." },
                { "name": "Patates Salatası", "price": 130, "image": "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Haşlanmış patatesli, zeytinyağlı salata.", "detailedDescription": "Haşlanmış patates, taze otlar ve hafif sosla hazırlanmış sevgi dolu bir salata." }
            ]
        },
        {
            "category": "Kokteyller",
            "items": [
                { "name": "Cool Lime", "price": 170, "image": "https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Lime ve nane ile hazırlanan ferahlatıcı soğuk içecek.", "detailedDescription": "Lime’ın ferahlatıcı canlılığını yansıtan bu içecek, Lumi Coffee’nin profesyonel dokunuşlarıyla sevgi içinde hazırlanır." },
                { "name": "Mojito", "price": 170, "image": "https://images.pexels.com/photos/4021983/pexels-photo-4021983.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Nane, lime ve soda ile yapılan klasik mojito.", "detailedDescription": "Taze lime ve nane ile hazırlanan bu klasik içecek, ferahlığı sevgi ve ustalıkla birleştirir." },
                { "name": "Berryhibiscus", "price": 170, "image": "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Hibiscus çayı ve kırmızı meyve aromalı içecek.", "detailedDescription": "Hibiscus ve kırmızı meyvelerin buluştuğu canlı bir tat deneyimi. Özenle hazırlanmış aromatik bir içim sunar." },
                { "name": "Lumi Shine", "price": 170, "image": "https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Citrus aromalı özel kokteyl karışımı.", "detailedDescription": "Citrus aromalarının parlak enerjisiyle hazırlanan Lumi Shine, sevgi dolu bir özenin yansımasıdır." },
                { "name": "Berry Glow", "price": 170, "image": "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Orman meyveleri ile hazırlanan serinletici içecek.", "detailedDescription": "Orman meyvelerinin tatlı-ekşi dengesini taşıyan bu içecek, özel hazırlık süreciyle profesyonel bir lezzet sunar." },
                { "name": "Blush Sakura", "price": 170, "image": "https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Sakura aromalı hafif tatlı kokteyl.", "detailedDescription": "Sakura aromalı bu zarif içecek, çiçeksi notasını sevgiyle ve incelikle taşır." },
                { "name": "Ruby Passion", "price": 170, "image": "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Passion fruit ve nar aromalı içecek.", "detailedDescription": "Passion fruit ve narın tropik birleşimiyle hazırlanan bu tatlı-ekşi içecek, Lumi Coffee’nin sevgisini taşır." },
                { "name": "Aurora Dragon", "price": 170, "image": "https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Dragon fruit aromalı tropik içecek.", "detailedDescription": "Egzotik dragon fruit aromasıyla hazırlanan bu özel içecek, profesyonellik ve sevginin tatlı bir göstergesidir." },
                { "name": "Lollipop Cactus", "price": 170, "image": "https://images.pexels.com/photos/4021983/pexels-photo-4021983.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kaktüs meyvesi aromalı özel karışım.", "detailedDescription": "Kaktüs meyvesinin doğal tatlılığıyla hazırlanan eğlenceli ve ferahlatıcı bir kokteyl." }
            ]
        },
        {
            "category": "Atıştırmalıklar",
            "items": [
                { "name": "Kaşarlı Tost", "price": 160, "image": "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Ekmek arasında kaşar peyniri.", "detailedDescription": "Eriyen kaşarın sıcaklığı ve taze ekmeğin uyumuyla hazırlanan klasik tost, Lumi Coffee’de sevgi ve özenle hazırlanır." },
                { "name": "Karışık Tost", "price": 175, "image": "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kaşar ve salam/sucuklu tost.", "detailedDescription": "Salam veya sucuk ile zenginleştirilmiş bu doyurucu tost, profesyonel bir şekilde hazırlanarak sıcak servis edilir." },
                { "name": "Kaşarlı Bazlama Tost", "price": 190, "image": "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Bazlama ekmeği ile hazırlanmış kaşarlı tost.", "detailedDescription": "Yumuşak bazlama arasında eriyen kaşarın lezzeti, ev sıcaklığında sevgiyle hazırlanır." },
                { "name": "Karışık Bazlama Tost", "price": 225, "image": "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Bazlama içinde kaşar ve salam/sucuk.", "detailedDescription": "Bazlamanın geleneksel lezzetini salam/sucuk ve kaşarla birleştiren doyurucu bir seçim." },
                { "name": "Patates Kızartması", "price": 150, "image": "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kızarmış patates dilimleri.", "detailedDescription": "Dışı çıtır, içi yumuşak patates kızartması, severek ve özenle hazırlanır." },
                { "name": "Çıtır Tabak", "price": 250, "image": "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Çıtır atıştırmalık karışımı.", "detailedDescription": "Farklı çıtır atıştırmalıkların bir araya geldiği bu tabak, paylaşım için ideal ve özenle hazırlanmıştır." },
                { "name": "Sigara Böreği", "price": 160, "image": "https://images.pexels.com/photos/248467/pexels-photo-248467.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Peynir dolgulu kızarmış börek.", "detailedDescription": "İnce yufkada peynir dolgusu ile hazırlanan hafif ve çıtır bir lezzet." },
                { "name": "Lumi Sandviç", "price": 85, "image": "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Peynir ve yeşillikli sandviç.", "detailedDescription": "Taze ekmek, peynir ve yeşilliklerle hazırlanan günlük ve özenli bir sandviç." },
                { "name": "Kumpir Bowl", "price": 275, "image": "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kumpir garnitürleri ile hazırlanmış patates bowl.", "detailedDescription": "Sıcak patates ve bol malzemeli garnitürlerle hazırlanan doyurucu ve sevgiyle tasarlanmış bir kase." }
            ]
        },
        {
            "category": "Tatlılar",
            "items": [
                { "name": "Cheesecake", "price": 230, "image": "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Krem peynir dolgulu cheesecake; limon, frambuaz veya lotus seçenekli.", "detailedDescription": "Krem peynirin ipeksi yapısı ve limonlu, frambuazlı veya lotuslu soslarla zenginleştirilen cheesecake, özenli bir hazırlığın ürünüdür." },
                { "name": "San Sebastian", "price": 250, "image": "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yanık yüzeyli yoğun cheesecake.", "detailedDescription": "Dışı yanık, içi akışkan bu özel cheesecake, Lumi Coffee’de sevgiyle hazırlanarak benzersiz bir tat sunar." },
                { "name": "Brownie", "price": 180, "image": "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yoğun çikolatalı kek.", "detailedDescription": "Yoğun çikolata aroması ve hafif nemli dokusuyla sıcaklık ve sevgi veren özel bir tatlı." },
                { "name": "Krep Sarma", "price": 250, "image": "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Krep içinde krema veya çikolata dolgusu.", "detailedDescription": "İnce krep içinde krema veya çikolata ile hazırlanan hafif ve zarif bir tatlı." },
                { "name": "Red Velvet", "price": 230, "image": "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kırmızı renkli kakaolu kek ve krem peynir kreması.", "detailedDescription": "Yumuşak dokulu kırmızı kek ve krem peynirli kreması ile özel bir tatlı deneyimi sunar." },
                { "name": "Çikolatalı Pasta", "price": 230, "image": "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kakaolu kek ve çikolatalı ganaj.", "detailedDescription": "Yoğun kakao aromasıyla hazırlanan bu pasta, tatlı severler için sevgiyle hazırlanmış bir klasiktir." },
                { "name": "Pancake Pops", "price": 180, "image": "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Mini pancake topları; sos ile servis.", "detailedDescription": "Mini pancake topları, eğlenceli sunumuyla hafif ve sevgi dolu bir lezzet sunar." },
                { "name": "Waffle", "price": 230, "image": "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Meyve ve çikolata soslu waffle.", "detailedDescription": "Taze meyveler ve çikolata soslarıyla hazırlanan bu waffle, Lumi Coffee’nin özenli dokunuşunu taşır." },
                { "name": "Waffle Bowl", "price": 290, "image": "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kase şeklinde waffle + çeşitli topping.", "detailedDescription": "Kase formunda waffle içinde bol malzemeyle hazırlanmış özel bir tatlı deneyimi." },
                { "name": "Magnolia", "price": 180, "image": "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Bisküvili sütlü tatlı; muz veya çilekli.", "detailedDescription": "Kadifemsi kreması ve meyveleriyle hafif ve geleneksel bir magnolia lezzeti." },
                { "name": "Spoonful", "price": 180, "image": "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yumuşak sütlü tatlı; çikolata veya karamel aromalı.", "detailedDescription": "Kaşıkla servis edilen yumuşacık dokulu hafif tatlı, özenle hazırlanır." }
            ]
        },
        {
            "category": "Sıcak Kahveler",
            "items": [
                { "name": "Espresso", "price": 105, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yoğun kahve shot.", "detailedDescription": "Yoğun aromalı espresso, sevgi ve profesyonellikle hazırlanmış saf kahve deneyimi sunar." },
                { "name": "Americano", "price": 125, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Espresso ve sıcak su.", "detailedDescription": "Espresso ve sıcak suyun birleştiği hafif içimli kahve, özenle hazırlanır." },
                { "name": "Cappuccino", "price": 125, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Espresso ve süt köpüğü.", "detailedDescription": "Süt köpüğü ve espresso dengesinin sevgiyle kurulduğu zengin kahve." },
                { "name": "Cortado", "price": 125, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Espresso ile eşit miktarda süt.", "detailedDescription": "Espresso ve sıcak sütün dengeli birleşimi, hassasiyetle hazırlanır." },
                { "name": "Mocha", "price": 135, "image": "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Espresso, süt ve kakao.", "detailedDescription": "Kakao ve kahvenin birleşiminden oluşan tatlı aromalı sıcak içecek." },
                { "name": "Macchiato", "price": 125, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Espresso üzerine süt köpüğü.", "detailedDescription": "Espresso üzerine ince süt köpüğü ile hazırlanan modern ve lezzetli bir kahve." },
                { "name": "Flat White", "price": 135, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yoğun kahve üzerine ince süt köpüğü.", "detailedDescription": "Yumuşak süt dokusu ile espresso aroması arasındaki mükemmel dengeyi sunar." },
                { "name": "Latte", "price": 135, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Espresso ve bol süt.", "detailedDescription": "Bol süt ve espresso ile hazırlanan yumuşak içimli latte." },
                { "name": "Filtre Kahve", "price": 125, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Demleme kahve.", "detailedDescription": "Demleme yöntemiyle hazırlanan hafif ve doğal kahve." },
                { "name": "White Chocolate Mocha", "price": 145, "image": "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Beyaz çikolatalı mocha.", "detailedDescription": "Beyaz çikolata aromalı yumuşak ve tatlı kahve deneyimi." },
                { "name": "Karamel Macchiato", "price": 145, "image": "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Karamelli espresso ve süt.", "detailedDescription": "Espresso, süt ve karamelin dengeli birleşimiyle hazırlanır." },
                { "name": "Vanilya Latte", "price": 145, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Vanilya aromalı latte.", "detailedDescription": "Vanilya aromalı tatlı ve yumuşak latte." },
                { "name": "Karamel Latte", "price": 145, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Karamel aromalı latte.", "detailedDescription": "Karamelin sıcak aromasıyla tatlandırılmış bol sütlü latte." },
                { "name": "Salted Karamel Latte", "price": 145, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Tuzlu karamel aromalı latte.", "detailedDescription": "Tuzlu karamelin modern sıcak latte yorumu." },
                { "name": "Irish Latte", "price": 145, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kremalı tatlı aromalı latte.", "detailedDescription": "Yumuşak kremalı aromasıyla tatlı ve özel latte." },
                { "name": "Chai Tea Latte", "price": 145, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Baharatlı chai çayı ve süt.", "detailedDescription": "Baharatlı chai aromasının sıcak sütle buluştuğu egzotik ve huzur verici içim." },
                { "name": "Spanish Latte", "price": 145, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yoğun sütlü latte.", "detailedDescription": "Yoğun sütlü yapısıyla tatlı ve zengin latte deneyimi sunar." },
                { "name": "Cookies Latte", "price": 145, "image": "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kurabiye aromalı latte.", "detailedDescription": "Kurabiye aromasıyla tatlandırılmış modern latte lezzeti." },
                { "name": "Toffee Nut Latte", "price": 145, "image": "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Fındıklı toffee aromalı latte.", "detailedDescription": "Fındıklı toffee aromalarının sıcak sütle birleştiği lezzetli bir latte." },
                { "name": "Antep Fıstığı Latte", "price": 155, "image": "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Antep fıstıklı latte.", "detailedDescription": "Antep fıstığının aromatik tadıyla zenginleştirilmiş özel latte." },
                { "name": "Tiramisu Latte", "price": 155, "image": "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Tiramisu aromalı latte.", "detailedDescription": "Tiramisu tatlısını çağrıştıran aromasıyla özel ve tatlı bir latte." }
            ]
        },
        {
            "category": "Soğuk Kahveler",
            "items": [
                { "name": "Ice Americano", "price": 135, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Soğuk su ve espresso.", "detailedDescription": "Buzlu su ve espresso ile hazırlanan ferahlatıcı ve sade bir soğuk kahve." },
                { "name": "Ice Chocolate", "price": 155, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Süt ve soğuk kakao karışımı.", "detailedDescription": "Soğuk süt ve kakao ile hazırlanan tatlı ve serin içimli çikolata keyfi." },
                { "name": "Ice Mocha", "price": 145, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Soğuk kahve ve çikolata karışımı.", "detailedDescription": "Kahve ve çikolatanın buzla buluştuğu hafif tatlı soğuk içecek." },
                { "name": "Ice White Mocha", "price": 155, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Beyaz çikolatalı soğuk mocha.", "detailedDescription": "Beyaz çikolata aromalı yumuşak ve hafif tatlı soğuk kahve." },
                { "name": "Ice Vanilya Latte", "price": 155, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Vanilya aromalı soğuk latte.", "detailedDescription": "Vanilya aromasıyla tatlandırılmış hafif ve ferahlatıcı latte." },
                { "name": "Ice Karamel Latte", "price": 155, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Karamelli soğuk latte.", "detailedDescription": "Karamelin tatlı notalarını taşıyan ferahlatıcı soğuk latte." },
                { "name": "Ice Salted Karamel Latte", "price": 155, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Tuzlu karamel aromalı soğuk latte.", "detailedDescription": "Tuzlu karamelin özel aromasıyla dengeli ve modern bir buzlu latte." },
                { "name": "Ice Spanish Latte", "price": 155, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yoğun sütlü soğuk latte.", "detailedDescription": "Yoğun sütlü tat profili ile yumuşak ve ferahlatıcı bir soğuk latte." },
                { "name": "Ice Cookies Latte", "price": 155, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Cookie aromalı soğuk latte.", "detailedDescription": "Kurabiye aromalı tatlı ve serin bir latte lezzeti." },
                { "name": "Ice Antep Fıstığı Latte", "price": 165, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Antep fıstığı aromalı soğuk latte.", "detailedDescription": "Antep fıstığı aromasıyla hazırlanan modern ve ferahlatıcı bir soğuk kahve." },
                { "name": "Ice Tiramisu Latte", "price": 165, "image": "https://images.pexels.com/photos/2615323/pexels-photo-2615323.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Tiramisu aromalı soğuk latte.", "detailedDescription": "Tiramisu aromalı tatlı ve hafif buzlu latte." }
            ]
        },
        {
            "category": "Geleneksel Kahveler",
            "items": [
                { "name": "Türk Kahvesi", "price": 100, "image": "https://images.pexels.com/photos/2478330/pexels-photo-2478330.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Klasik Türk kahvesi.", "detailedDescription": "Geleneksel Türk kahvesi yöntemleriyle hazırlanmış yoğun ve aromatik sıcak içim." },
                { "name": "Kumda Kahve", "price": 120, "image": "https://images.pexels.com/photos/2478330/pexels-photo-2478330.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Kumda pişirilmiş yoğun Türk kahvesi.", "detailedDescription": "Kum üzerinde ağır ateşte pişirilerek yoğun aroma kazanan özel kahve deneyimi." },
                { "name": "Dibek Kahvesi", "price": 110, "image": "https://images.pexels.com/photos/2478330/pexels-photo-2478330.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Dövme yöntemiyle hazırlanmış aromatik kahve.", "detailedDescription": "Dövme yöntemiyle elde edilen yumuşak ve aromatik dibek kahvesi." },
                { "name": "Menengiç Kahvesi", "price": 110, "image": "https://images.pexels.com/photos/2478330/pexels-photo-2478330.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Menengiç ağacının meyvesinden yapılan kahve.", "detailedDescription": "Menengiç meyvesinden hazırlanan doğal ve hafif fıstıksı aromalı kahve." },
                { "name": "Damla Sakızlı Türk Kahvesi", "price": 110, "image": "https://images.pexels.com/photos/2478330/pexels-photo-2478330.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Damla sakızı aromalı Türk kahvesi.", "detailedDescription": "Damla sakızının hoş kokusuyla zenginleşen aromatik Türk kahvesi." },
                { "name": "Çikolata & Portakal Türk Kahvesi", "price": 110, "image": "https://images.pexels.com/photos/2478330/pexels-photo-2478330.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Çikolata ve portakal aromalı Türk kahvesi.", "detailedDescription": "Çikolata ve portakalın modern aromalarıyla özel bir Türk kahvesi yorumu." }
            ]
        },
        {
            "category": "Sıcak İçecekler",
            "items": [
                { "name": "Çay", "price": 45, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Demleme siyah çay.", "detailedDescription": "Klasik ve sıcak demli siyah çay." },
                { "name": "Fincan Çay", "price": 75, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Daha yoğun servis edilen çay.", "detailedDescription": "Daha yoğun ve aromatik fincan çay deneyimi." },
                { "name": "Salep", "price": 150, "image": "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Sütlü tarçınlı sıcak içecek.", "detailedDescription": "Süt ve tarçının sıcak buluşmasıyla hazırlanan özenli bir içecek." },
                { "name": "Sıcak Çikolata", "price": 150, "image": "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Yoğun kakaolu içecek.", "detailedDescription": "Yoğun kakao aromasıyla hazırlanan sıcak ve tatlı içecek." },
                { "name": "Beyaz Sıcak Çikolata", "price": 150, "image": "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Beyaz çikolata ile hazırlanan sıcak içecek.", "detailedDescription": "Beyaz çikolatanın hafif tatlı aromasıyla hazırlanan özel içim." }
            ]
        },
        {
            "category": "Bitki Çayları",
            "items": [
                { "name": "Nane Limon", "price": 125, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Nane ve limon kabuğu karışımı bitki çayı.", "detailedDescription": "Taze nane ve limonun doğal aromasıyla hazırlanan ferahlatıcı bitki çayı." },
                { "name": "Hibiscus", "price": 125, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Hibiscus çiçeğinden hazırlanmış çay.", "detailedDescription": "Hibiscus çiçeğinin canlı kırmızı rengi ve hafif ekşi aromasıyla özel bir sıcak içim." },
                { "name": "Kış Çayı", "price": 125, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Baharat ve bitki karışımlı sıcak çay.", "detailedDescription": "Baharat ve bitki karışımıyla hazırlanmış sıcak ve aromatik kış içeceği." },
                { "name": "Yeşil Çay", "price": 125, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Hafif fermente edilmiş çay yaprakları.", "detailedDescription": "Hafif ve doğal tat profiline sahip sağlıklı sıcak çay." },
                { "name": "Ihlamur", "price": 125, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Ihlamur çiçeği demlemesi.", "detailedDescription": "Yumuşak çiçek aromasıyla hazırlanan huzur verici bitki çayı." },
                { "name": "Adaçayı", "price": 125, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Adaçayı yapraklarından bitki çayı.", "detailedDescription": "Doğal bitkisel aromasıyla ferahlatıcı ve sakinleştirici sıcak içim." },
                { "name": "Melisa", "price": 125, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Melisa yaprağı, limonsu aromalı.", "detailedDescription": "Limonumsu tat profiliyle rahatlatıcı bir bitki çayı." },
                { "name": "Papatya Çayı", "price": 125, "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Papatya çiçeği ile hazırlanan rahatlatıcı çay.", "detailedDescription": "Hafif çiçek aromasıyla sakinleştirici ve huzur veren klasik bitki çayı." }
            ]
        },
        {
            "category": "Milkshake",
            "items": [
                { "name": "Vanilyalı Milkshake", "price": 180, "image": "https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Vanilya dondurma ve süt ile hazırlanmış milkshake.", "detailedDescription": "Vanilya aromalı dondurma ve süt ile hazırlanan, kremamsı yapıda tatlı bir içim deneyimi." },
                { "name": "Çilekli Milkshake", "price": 180, "image": "https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Çilek aromalı dondurma ile yapılan milkshake.", "detailedDescription": "Çilek aromalı dondurma ile hazırlanan ferahlatıcı ve tatlı milkshake." },
                { "name": "Çikolatalı Milkshake", "price": 180, "image": "https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Çikolata aromalı milkshake.", "detailedDescription": "Yoğun çikolata aromasıyla hazırlanmış kremamsı milkshake lezzeti." },
                { "name": "Muzlu Milkshake", "price": 180, "image": "https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Muz ve vanilya aromalı milkshake.", "detailedDescription": "Doğal muz aromasıyla hafif tatlı ve yumuşak içimli milkshake." },
                { "name": "Karamelli Milkshake", "price": 180, "image": "https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Karamel soslu milkshake.", "detailedDescription": "Karamelin sıcak tatlılığıyla zenginleştirilmiş yoğun milkshake." },
                { "name": "Oreolu Milkshake", "price": 180, "image": "https://images.pexels.com/photos/103566/pexels-photo-103566.jpeg?auto=compress&cs=tinysrgb&w=600", "description": "Oreo bisküvili milkshake.", "detailedDescription": "Oreo bisküvileriyle hazırlanan eğlenceli ve bol aromalı milkshake." }
            ]
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const categoryList = document.getElementById('categoryList');
    const menuContent = document.getElementById('menuContent');

    menuData.menu.forEach((section, index) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const sectionId = `section-${index}`;
        a.href = `#${sectionId}`;
        a.textContent = section.category;
        li.appendChild(a);
        categoryList.appendChild(li);

        const sectionEl = document.createElement('section');
        sectionEl.id = sectionId;
        sectionEl.classList.add('menu-section');

        const title = document.createElement('h2');
        title.classList.add('section-title');
        title.textContent = section.category;
        sectionEl.appendChild(title);

        const grid = document.createElement('div');
        grid.classList.add('product-grid');

        section.items.forEach(item => {
            const article = document.createElement('article');
            article.classList.add('product-card');

            const imgDiv = document.createElement('div');
            imgDiv.classList.add('product-image');
            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.name;
            img.loading = "lazy";

            // Resim yüklendiğinde fade-in animasyonu için class ekle
            img.onload = function () {
                this.classList.add('loaded');
            };

            imgDiv.appendChild(img);

            const detailsDiv = document.createElement('div');
            detailsDiv.classList.add('product-details');

            const headerDiv = document.createElement('div');
            headerDiv.classList.add('product-header');

            const name = document.createElement('h3');
            name.classList.add('product-title');
            name.textContent = item.name;

            headerDiv.appendChild(name);

            // Only show price if it's greater than 0
            if (item.price > 0) {
                const price = document.createElement('span');
                price.classList.add('product-price');
                price.textContent = `${item.price}₺`;
                headerDiv.appendChild(price);
            }

            // Kısa açıklama (listede görünecek)
            const desc = document.createElement('p');
            desc.classList.add('product-desc');
            desc.textContent = item.description || "";

            detailsDiv.appendChild(headerDiv);
            detailsDiv.appendChild(desc);

            article.appendChild(imgDiv);
            article.appendChild(detailsDiv);
            grid.appendChild(article);
        });

        sectionEl.appendChild(grid);
        menuContent.appendChild(sectionEl);
    });

    const navLinks = document.querySelectorAll('.category-list a');
    const sections = document.querySelectorAll('.menu-section');
    const navContainer = document.querySelector('.category-list');

    let isManualScrolling = false;
    let scrollTimeout;

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            // Manuel kaydırma başladı, scroll dinleyicisini kilitle
            isManualScrolling = true;

            // Tıklanan linki hemen aktif yap ve diğerlerini temizle
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Menü çubuğunu ortala
            const linkLeft = link.offsetLeft;
            const linkWidth = link.offsetWidth;
            const containerWidth = navContainer.offsetWidth;
            const scrollPosition = linkLeft - (containerWidth / 2) + (linkWidth / 2);

            navContainer.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });

            // Sayfayı hedef bölüme kaydır
            const headerOffset = 100;
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });

            // Kaydırma işlemi bittikten sonra kilidi kaldır
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                isManualScrolling = false;
                // Kilit açılınca son durumu kontrol et
                highlightNav();
            }, 800); // Smooth scroll süresi kadar bekle
        });
    });

    let lastActiveId = '';

    const highlightNav = () => {
        // Eğer kullanıcı menüden tıkladıysa otomatik algılamayı durdur
        if (isManualScrolling) return;

        let current = '';
        // Ekranın ortasını referans al (Daha kararlı geçiş sağlar)
        const scrollPosition = window.scrollY + (window.innerHeight / 3);

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionBottom = sectionTop + sectionHeight;

            // Eğer ekranın belirlediğimiz noktası, bu bölümün sınırları içindeyse
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = section.getAttribute('id');
            }
        });

        // Eğer aktif bölüm değişmediyse işlem yapma
        if (current === lastActiveId) return;
        lastActiveId = current;

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (current && link.getAttribute('href') === '#' + current) {
                link.classList.add('active');

                // Aktif olan menü öğesini ortala
                const linkLeft = link.offsetLeft;
                const linkWidth = link.offsetWidth;
                const containerWidth = navContainer.offsetWidth;
                const scrollPos = linkLeft - (containerWidth / 2) + (linkWidth / 2);

                navContainer.scrollTo({
                    left: scrollPos,
                    behavior: 'smooth'
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav);
    // Sayfa yüklendiğinde bir kere çalıştır
    setTimeout(highlightNav, 100);

    // Lightbox fonksiyonları
    const createLightbox = () => {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.id = 'productLightbox';

        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close" aria-label="Kapat">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <img class="lightbox-image" src="" alt="">
                <div class="lightbox-details">
                    <div class="lightbox-header">
                        <h3 class="lightbox-title"></h3>
                        <span class="lightbox-price"></span>
                    </div>
                    <div class="lightbox-descriptions">
                        <p class="lightbox-short-desc"></p>
                        <p class="lightbox-description"></p>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(lightbox);
        return lightbox;
    };

    const lightbox = createLightbox();
    const lightboxContent = lightbox.querySelector('.lightbox-content');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    // Lightbox açma fonksiyonu
    const openLightbox = (item) => {
        const lightboxImage = lightbox.querySelector('.lightbox-image');
        const lightboxTitle = lightbox.querySelector('.lightbox-title');
        const lightboxPrice = lightbox.querySelector('.lightbox-price');
        const lightboxShortDesc = lightbox.querySelector('.lightbox-short-desc');
        const lightboxDesc = lightbox.querySelector('.lightbox-description');

        lightboxImage.src = item.image;
        lightboxImage.alt = item.name;
        lightboxTitle.textContent = item.name;

        // Kısa açıklama (üstte)
        lightboxShortDesc.textContent = item.description || '';
        lightboxShortDesc.style.fontWeight = 'bold';
        lightboxShortDesc.style.marginBottom = '10px';
        lightboxShortDesc.style.color = 'var(--primary-color)';

        // Uzun açıklama (altta)
        lightboxDesc.textContent = item.detailedDescription || item.description || 'Lumi Coffee & More özel lezzeti.';

        if (item.price > 0) {
            lightboxPrice.textContent = `${item.price}₺`;
        } else {
            lightboxPrice.textContent = 'Kampanya';
        }

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Scroll kilitle
    };

    // Lightbox kapama fonksiyonu
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Scroll kilidini kaldır
    };

    // Tüm ürün kartlarına click event ekle
    menuData.menu.forEach((section) => {
        section.items.forEach((item) => {
            // Her ürün kartını bulup event ekle
            setTimeout(() => {
                const productCards = document.querySelectorAll('.product-card');
                productCards.forEach((card) => {
                    const cardTitle = card.querySelector('.product-title').textContent;
                    if (cardTitle === item.name) {
                        card.addEventListener('click', () => {
                            openLightbox(item);
                        });
                    }
                });
            }, 100);
        });
    });

    // Kapatma eventi - X butonu
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });

    // Kapatma eventi - Overlay'e tıklama
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Kapatma eventi - ESC tuşu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
});
