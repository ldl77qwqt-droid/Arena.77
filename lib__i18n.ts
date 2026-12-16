export const LANGS = { ar:"العربية", en:"English", fr:"Français", es:"Español", tr:"Türkçe" } as const;
export type Lang = keyof typeof LANGS;
export const RTL: Lang[] = ["ar"];
type Dict = Record<string,string>;
export const T: Record<Lang,Dict> = {
 ar:{live:"مباشر",today:"اليوم",tomorrow:"باجر",week:"الأسبوع القادم",football:"كرة القدم",basketball:"كرة السلة",standings:"الترتيب",scorers:"الهدافون",upcoming:"قادمة",finished:"انتهت",postponed:"مؤجلة",none:"لا توجد مباريات",updated:"آخر تحديث",error:"تعذر تحميل البيانات. أعد المحاولة.",league:"رقم الدوري",pts:"نقاط",tz:"توقيت بغداد"},
 en:{live:"Live",today:"Today",tomorrow:"Tomorrow",week:"Next week",football:"Football",basketball:"Basketball",standings:"Standings",scorers:"Top scorers",upcoming:"Upcoming",finished:"Finished",postponed:"Postponed",none:"No matches",updated:"Last update",error:"Couldn't load data. Try again.",league:"League ID",pts:"Pts",tz:"Baghdad time"},
 fr:{live:"En direct",today:"Aujourd'hui",tomorrow:"Demain",week:"Semaine prochaine",football:"Football",basketball:"Basket",standings:"Classement",scorers:"Meilleurs buteurs",upcoming:"À venir",finished:"Terminé",postponed:"Reporté",none:"Aucun match",updated:"Dernière mise à jour",error:"Chargement impossible. Réessayez.",league:"ID du championnat",pts:"Pts",tz:"Heure de Bagdad"},
 es:{live:"En vivo",today:"Hoy",tomorrow:"Mañana",week:"Próxima semana",football:"Fútbol",basketball:"Baloncesto",standings:"Clasificación",scorers:"Goleadores",upcoming:"Próximo",finished:"Finalizado",postponed:"Aplazado",none:"Sin partidos",updated:"Última actualización",error:"No se pudo cargar. Inténtalo de nuevo.",league:"ID de liga",pts:"Pts",tz:"Hora de Bagdad"},
 tr:{live:"Canlı",today:"Bugün",tomorrow:"Yarın",week:"Gelecek hafta",football:"Futbol",basketball:"Basketbol",standings:"Puan durumu",scorers:"Gol krallığı",upcoming:"Yaklaşan",finished:"Bitti",postponed:"Ertelendi",none:"Maç yok",updated:"Son güncelleme",error:"Veri yüklenemedi. Tekrar deneyin.",league:"Lig ID",pts:"Puan",tz:"Bağdat saati"}
};
