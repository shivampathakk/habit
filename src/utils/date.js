import { format, subDays, isSameDay } from "date-fns";

export const todayKey = () => format(new Date(), "yyyy-MM-dd");
export const dateKey = (d) => format(d, "yyyy-MM-dd");
export const lastNDaysKeys = (n) => {
  const out = [];
  for (let i = 0; i < n; i++) out.push(dateKey(subDays(new Date(), i)));
  return out;
};
export const isToday = (dateStr) => isSameDay(new Date(dateStr), new Date());
