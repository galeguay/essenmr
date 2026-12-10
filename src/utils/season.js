// Temporada navideña: del 1 de diciembre al 6 de enero (Reyes), en la hora local de quien visita.
// Para probar fuera de fecha: VITE_NAVIDAD=on (o "off" para apagarla) en .env.local.
export function isChristmasSeason(date = new Date()) {
    const override = import.meta.env.VITE_NAVIDAD;
    if (override === "on") return true;
    if (override === "off") return false;

    const month = date.getMonth();
    const day = date.getDate();
    return month === 11 || (month === 0 && day <= 6);
}
