// Club names by interface language.
const STOP = new Set(["1", "ac", "afc", "as", "ca", "cd", "cf", "de", "fc", "fk", "rc", "rcd", "sc", "sd", "ssc", "ud", "us"]);
export function normTeam(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, " ").split(" ").filter(t => t && !STOP.has(t)).join(" ");
}
const NAMES: Record<string, [string, string]> = {
"arsenal": [
"أرسنال",
"Arsenal"
],
"aston villa": [
"أستون فيلا",
"Aston Villa"
],
"bournemouth": [
"بورنموث",
"Bournemouth"
],
"brentford": [
"برينتفورد",
"Brentford"
],
"brighton": [
"برايتون",
"Brighton & Hove Albion"
],
"brighton hove albion": [
"برايتون",
"Brighton & Hove Albion"
],
"burnley": [
"بيرنلي",
"Burnley"
],
"chelsea": [
"تشيلسي",
"Chelsea"
],
"crystal palace": [
"كريستال بالاس",
"Crystal Palace"
],
"everton": [
"إيفرتون",
"Everton"
],
"fulham": [
"فولهام",
"Fulham"
],
"leeds united": [
"ليدز يونايتد",
"Leeds United"
],
"leeds": [
"ليدز يونايتد",
"Leeds United"
],
"liverpool": [
"ليفربول",
"Liverpool"
],
"manchester city": [
"مانشستر سيتي",
"Manchester City"
],
"man city": [
"مانشستر سيتي",
"Manchester City"
],
"manchester united": [
"مانشستر يونايتد",
"Manchester United"
],
"man united": [
"مانشستر يونايتد",
"Manchester United"
],
"newcastle united": [
"نيوكاسل يونايتد",
"Newcastle United"
],
"newcastle": [
"نيوكاسل يونايتد",
"Newcastle United"
],
"nottingham forest": [
"نوتنغهام فورست",
"Nottingham Forest"
],
"nottm forest": [
"نوتنغهام فورست",
"Nottingham Forest"
],
"sunderland": [
"سندرلاند",
"Sunderland"
],
"tottenham hotspur": [
"توتنهام",
"Tottenham Hotspur"
],
"tottenham": [
"توتنهام",
"Tottenham Hotspur"
],
"spurs": [
"توتنهام",
"Tottenham Hotspur"
],
"west ham united": [
"وست هام",
"West Ham United"
],
"west ham": [
"وست هام",
"West Ham United"
],
"wolverhampton wanderers": [
"ولفرهامبتون",
"Wolverhampton"
],
"wolves": [
"ولفرهامبتون",
"Wolverhampton"
],
"leicester city": [
"ليستر سيتي",
"Leicester City"
],
"leicester": [
"ليستر سيتي",
"Leicester City"
],
"southampton": [
"ساوثهامبتون",
"Southampton"
],
"ipswich town": [
"إيبسويتش",
"Ipswich Town"
],
"ipswich": [
"إيبسويتش",
"Ipswich Town"
],
"sheffield united": [
"شيفيلد يونايتد",
"Sheffield United"
],
"athletic club": [
"أتلتيك بلباو",
"Athletic Bilbao"
],
"athletic bilbao": [
"أتلتيك بلباو",
"Athletic Bilbao"
],
"atletico madrid": [
"أتلتيكو مدريد",
"Atlético Madrid"
],
"club atletico madrid": [
"أتلتيكو مدريد",
"Atlético Madrid"
],
"atleti": [
"أتلتيكو مدريد",
"Atlético Madrid"
],
"barcelona": [
"برشلونة",
"Barcelona"
],
"barca": [
"برشلونة",
"Barcelona"
],
"real madrid": [
"ريال مدريد",
"Real Madrid"
],
"real sociedad": [
"ريال سوسيداد",
"Real Sociedad"
],
"real betis": [
"ريال بيتيس",
"Real Betis"
],
"betis": [
"ريال بيتيس",
"Real Betis"
],
"real betis balompie": [
"ريال بيتيس",
"Real Betis"
],
"sevilla": [
"إشبيلية",
"Sevilla"
],
"villarreal": [
"فياريال",
"Villarreal"
],
"valencia": [
"فالنسيا",
"Valencia"
],
"celta vigo": [
"سيلتا فيغو",
"Celta Vigo"
],
"celta": [
"سيلتا فيغو",
"Celta Vigo"
],
"getafe": [
"خيتافي",
"Getafe"
],
"osasuna": [
"أوساسونا",
"Osasuna"
],
"rayo vallecano": [
"رايو فاليكانو",
"Rayo Vallecano"
],
"mallorca": [
"ريال مايوركا",
"Mallorca"
],
"girona": [
"جيرونا",
"Girona"
],
"alaves": [
"ألافيس",
"Alavés"
],
"deportivo alaves": [
"ألافيس",
"Alavés"
],
"espanyol": [
"إسبانيول",
"Espanyol Barcelona"
],
"espanyol barcelona": [
"إسبانيول",
"Espanyol Barcelona"
],
"elche": [
"إلتشي",
"Elche"
],
"levante": [
"ليفانتي",
"Levante"
],
"real oviedo": [
"ريال أوفييدو",
"Real Oviedo"
],
"oviedo": [
"ريال أوفييدو",
"Real Oviedo"
],
"las palmas": [
"لاس بالماس",
"Las Palmas"
],
"cadiz": [
"كاديز",
"Cadiz"
],
"granada": [
"غرناطة",
"Granada"
],
"almeria": [
"ألميريا",
"Almeria"
],
"inter": [
"إنتر ميلان",
"Inter Milan"
],
"internazionale": [
"إنتر ميلان",
"Inter Milan"
],
"internazionale milano": [
"إنتر ميلان",
"Inter Milan"
],
"inter milan": [
"إنتر ميلان",
"Inter Milan"
],
"milan": [
"ميلان",
"AC Milan"
],
"juventus": [
"يوفنتوس",
"Juventus"
],
"napoli": [
"نابولي",
"Napoli"
],
"roma": [
"روما",
"Roma"
],
"lazio": [
"لاتسيو",
"Ss Lazio"
],
"ss lazio": [
"لاتسيو",
"Ss Lazio"
],
"atalanta": [
"أتالانتا",
"Atalanta Bc"
],
"atalanta bc": [
"أتالانتا",
"Atalanta Bc"
],
"fiorentina": [
"فيورنتينا",
"Acf Fiorentina"
],
"acf fiorentina": [
"فيورنتينا",
"Acf Fiorentina"
],
"bologna": [
"بولونيا",
"Bologna 1909"
],
"bologna 1909": [
"بولونيا",
"Bologna 1909"
],
"torino": [
"تورينو",
"Torino"
],
"genoa": [
"جنوى",
"Genoa Cfc"
],
"genoa cfc": [
"جنوى",
"Genoa Cfc"
],
"udinese": [
"أودينيزي",
"Udinese Calcio"
],
"udinese calcio": [
"أودينيزي",
"Udinese Calcio"
],
"sassuolo": [
"ساسولو",
"Sassuolo Calcio"
],
"sassuolo calcio": [
"ساسولو",
"Sassuolo Calcio"
],
"cagliari": [
"كالياري",
"Cagliari Calcio"
],
"cagliari calcio": [
"كالياري",
"Cagliari Calcio"
],
"parma": [
"بارما",
"Parma Calcio 1913"
],
"parma calcio 1913": [
"بارما",
"Parma Calcio 1913"
],
"lecce": [
"ليتشي",
"Lecce"
],
"como": [
"كومو",
"Como 1907"
],
"como 1907": [
"كومو",
"Como 1907"
],
"hellas verona": [
"هيلاس فيرونا",
"Hellas Verona"
],
"verona": [
"هيلاس فيرونا",
"Hellas Verona"
],
"cremonese": [
"كريمونيزي",
"Cremonese"
],
"pisa": [
"بيزا",
"Pisa 1909"
],
"pisa 1909": [
"بيزا",
"Pisa 1909"
],
"empoli": [
"إمبولي",
"Empoli"
],
"monza": [
"مونزا",
"Monza"
],
"venezia": [
"البندقية",
"Venezia"
],
"bayern munich": [
"بايرن ميونخ",
"Bayern Munchen"
],
"bayern munchen": [
"بايرن ميونخ",
"Bayern Munchen"
],
"bayern": [
"بايرن ميونخ",
"Bayern Munchen"
],
"borussia dortmund": [
"بوروسيا دورتموند",
"Borussia Dortmund"
],
"dortmund": [
"بوروسيا دورتموند",
"Borussia Dortmund"
],
"bvb": [
"بوروسيا دورتموند",
"Borussia Dortmund"
],
"bayer 04 leverkusen": [
"باير ليفركوزن",
"Bayer Leverkusen"
],
"leverkusen": [
"باير ليفركوزن",
"Bayer Leverkusen"
],
"bayer leverkusen": [
"باير ليفركوزن",
"Bayer Leverkusen"
],
"rb leipzig": [
"لايبزيغ",
"RB Leipzig"
],
"leipzig": [
"لايبزيغ",
"RB Leipzig"
],
"eintracht frankfurt": [
"آينتراخت فرانكفورت",
"Eintracht Frankfurt"
],
"frankfurt": [
"آينتراخت فرانكفورت",
"Eintracht Frankfurt"
],
"vfb stuttgart": [
"شتوتغارت",
"VfB Stuttgart"
],
"stuttgart": [
"شتوتغارت",
"VfB Stuttgart"
],
"borussia monchengladbach": [
"بوروسيا مونشنغلادباخ",
"Borussia Mönchengladbach"
],
"gladbach": [
"بوروسيا مونشنغلادباخ",
"Borussia Mönchengladbach"
],
"m gladbach": [
"بوروسيا مونشنغلادباخ",
"Borussia Mönchengladbach"
],
"vfl wolfsburg": [
"فولفسبورغ",
"VfL Wolfsburg"
],
"wolfsburg": [
"فولفسبورغ",
"VfL Wolfsburg"
],
"freiburg": [
"فرايبورغ",
"Freiburg"
],
"tsg hoffenheim": [
"هوفنهايم",
"Hoffenheim"
],
"tsg 1899 hoffenheim": [
"هوفنهايم",
"Hoffenheim"
],
"hoffenheim": [
"هوفنهايم",
"Hoffenheim"
],
"fsv mainz 05": [
"ماينز",
"Mainz 05"
],
"mainz 05": [
"ماينز",
"Mainz 05"
],
"mainz": [
"ماينز",
"Mainz 05"
],
"werder bremen": [
"فيردر بريمن",
"Werder Bremen"
],
"sv werder bremen": [
"فيردر بريمن",
"Werder Bremen"
],
"augsburg": [
"أوغسبورغ",
"Augsburg"
],
"union berlin": [
"أونيون برلين",
"Union Berlin"
],
"koln": [
"كولن",
"1. FC Köln"
],
"cologne": [
"كولن",
"1. FC Köln"
],
"hamburger sv": [
"هامبورغ",
"Hamburger Sv"
],
"hamburg": [
"هامبورغ",
"Hamburger Sv"
],
"st pauli": [
"سانت باولي",
"St. Pauli"
],
"heidenheim 1846": [
"هايدنهايم",
"Heidenheim"
],
"heidenheim": [
"هايدنهايم",
"Heidenheim"
],
"vfl bochum 1848": [
"بوخوم",
"Bochum"
],
"bochum": [
"بوخوم",
"Bochum"
],
"holstein kiel": [
"هولشتاين كيل",
"Holstein Kiel"
],
"paris saint germain": [
"باريس سان جيرمان",
"Paris Saint-Germain"
],
"psg": [
"باريس سان جيرمان",
"Paris Saint-Germain"
],
"paris sg": [
"باريس سان جيرمان",
"Paris Saint-Germain"
],
"olympique marseille": [
"مارسيليا",
"Marseille"
],
"marseille": [
"مارسيليا",
"Marseille"
],
"olympique lyonnais": [
"ليون",
"Lyon"
],
"lyon": [
"ليون",
"Lyon"
],
"monaco": [
"موناكو",
"Monaco"
],
"lille osc": [
"ليل",
"Lille"
],
"lille": [
"ليل",
"Lille"
],
"losc lille": [
"ليل",
"Lille"
],
"ogc nice": [
"نيس",
"Nice"
],
"nice": [
"نيس",
"Nice"
],
"lens": [
"لانس",
"Lens"
],
"stade rennais 1901": [
"رين",
"Rennes"
],
"rennes": [
"رين",
"Rennes"
],
"stade rennais": [
"رين",
"Rennes"
],
"strasbourg alsace": [
"ستراسبورغ",
"Strasbourg"
],
"strasbourg": [
"ستراسبورغ",
"Strasbourg"
],
"nantes": [
"نانت",
"Nantes"
],
"toulouse": [
"تولوز",
"Toulouse"
],
"stade brestois 29": [
"بريست",
"Brest"
],
"brest": [
"بريست",
"Brest"
],
"stade reims": [
"ريمس",
"Reims"
],
"reims": [
"ريمس",
"Reims"
],
"montpellier hsc": [
"مونبلييه",
"Montpellier Hsc"
],
"montpellier": [
"مونبلييه",
"Montpellier Hsc"
],
"aj auxerre": [
"أوكسير",
"Aj Auxerre"
],
"auxerre": [
"أوكسير",
"Aj Auxerre"
],
"angers sco": [
"أنجيه",
"Angers Sco"
],
"angers": [
"أنجيه",
"Angers Sco"
],
"le havre": [
"لوهافر",
"Le Havre"
],
"lorient": [
"لوريان",
"Lorient"
],
"metz": [
"ميتز",
"Metz"
],
"paris": [
"باريس إف سي",
"Paris"
],
"sl benfica": [
"بنفيكا",
"Sl Benfica"
],
"benfica": [
"بنفيكا",
"Sl Benfica"
],
"sporting clube portugal": [
"سبورتينغ لشبونة",
"Sporting CP"
],
"sporting cp": [
"سبورتينغ لشبونة",
"Sporting CP"
],
"sporting lisbon": [
"سبورتينغ لشبونة",
"Sporting CP"
],
"sporting": [
"سبورتينغ لشبونة",
"Sporting CP"
],
"porto": [
"بورتو",
"Porto"
],
"braga": [
"براغا",
"Braga"
],
"sporting clube braga": [
"براغا",
"Braga"
],
"ajax": [
"أياكس",
"Ajax"
],
"psv": [
"آيندهوفن",
"PSV Eindhoven"
],
"psv eindhoven": [
"آيندهوفن",
"PSV Eindhoven"
],
"feyenoord": [
"فينورد",
"Feyenoord"
],
"feyenoord rotterdam": [
"فينورد",
"Feyenoord"
],
"az": [
"ألكمار",
"AZ Alkmaar"
],
"az alkmaar": [
"ألكمار",
"AZ Alkmaar"
],
"twente": [
"تفينتي",
"Twente"
],
"celtic": [
"سيلتيك",
"Celtic"
],
"rangers": [
"رينجرز",
"Rangers"
],
"club brugge kv": [
"كلوب بروج",
"Club Brugge"
],
"club brugge": [
"كلوب بروج",
"Club Brugge"
],
"brugge": [
"كلوب بروج",
"Club Brugge"
],
"rsc anderlecht": [
"أندرلخت",
"Anderlecht"
],
"anderlecht": [
"أندرلخت",
"Anderlecht"
],
"galatasaray": [
"غلطة سراي",
"Galatasaray Sk"
],
"galatasaray sk": [
"غلطة سراي",
"Galatasaray Sk"
],
"fenerbahce": [
"فنربخشة",
"Fenerbahçe"
],
"fenerbahce sk": [
"فنربخشة",
"Fenerbahçe"
],
"besiktas": [
"بشيكتاش",
"Beşiktaş"
],
"besiktas jk": [
"بشيكتاش",
"Beşiktaş"
],
"shakhtar donetsk": [
"شاختار دونتسك",
"Shakhtar Donetsk"
],
"dynamo kyiv": [
"دينامو كييف",
"Dynamo Kyiv"
],
"dynamo kiev": [
"دينامو كييف",
"Dynamo Kyiv"
],
"red bull salzburg": [
"سالزبورغ",
"Red Bull Salzburg"
],
"salzburg": [
"سالزبورغ",
"Red Bull Salzburg"
],
"rb salzburg": [
"سالزبورغ",
"Red Bull Salzburg"
],
"olympiacos": [
"أولمبياكوس",
"Olympiacos"
],
"olympiakos": [
"أولمبياكوس",
"Olympiacos"
],
"panathinaikos": [
"بانثينايكوس",
"Panathinaikos"
],
"copenhagen": [
"كوبنهاغن",
"FC Copenhagen"
],
"k benhavn": [
"كوبنهاغن",
"FC Copenhagen"
],
"slavia praha": [
"سلافيا براغ",
"Slavia Prague"
],
"sk slavia praha": [
"سلافيا براغ",
"Slavia Prague"
],
"slavia prague": [
"سلافيا براغ",
"Slavia Prague"
],
"gnk dinamo zagreb": [
"دينامو زغرب",
"Gnk Dinamo Zagreb"
],
"dinamo zagreb": [
"دينامو زغرب",
"Gnk Dinamo Zagreb"
],
"crvena zvezda": [
"النجم الأحمر",
"Red Star Belgrade"
],
"red star belgrade": [
"النجم الأحمر",
"Red Star Belgrade"
],
"bsc young boys": [
"يونغ بويز",
"Bsc Young Boys"
],
"young boys": [
"يونغ بويز",
"Bsc Young Boys"
],
"qarabag": [
"قاراباغ",
"Qarabağ"
]
};
// Arabic UI gets the Arabic name, every other language gets a clean English name; unknown clubs keep the provider name.
export function localTeam(name: string, lang: string) {
  const hit = NAMES[normTeam(name)];
  return !hit ? name : lang === "ar" ? hit[0] : hit[1];
}
