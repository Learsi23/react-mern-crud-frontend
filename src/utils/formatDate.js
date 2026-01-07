import { format } from "date-fns";
import { es } from "date-fns/locale";

export const formatDate = (isoString) => {
    const date = new Date(isoString);
    return format(date, "dd 'de' MMM 'de' yyyy", { locale: es })
};