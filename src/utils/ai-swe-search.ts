/**
 * Search over a tiny help centre, by shared words and by meaning.
 * The meaning scores were measured on 28 December 2026 with the model multilingual-e5-small
 * on this computer; they are stored here because the model is too large for a web page.
 */
export type Lang = 'en' | 'vi';
export interface Passage { id: string; en: string; vi: string }

export const PASSAGES: Passage[] = [
  { id: 'settle', en: "When you sell shares, the cash arrives on the second working day after the trading day (T+2). Weekends and public holidays do not count.", vi: "Khi bạn bán cổ phiếu, tiền về tài khoản vào ngày làm việc thứ hai sau ngày giao dịch (T+2). Không tính cuối tuần và ngày lễ." },
  { id: 'advance', en: "Cash that has not arrived yet can be used early through a cash advance. A daily fee applies. The current rate is shown in the app under Cash, Advance.", vi: "Khoản tiền chưa về có thể dùng sớm bằng dịch vụ ứng trước. Có tính phí theo ngày. Mức phí hiện tại xem trong app, mục Tiền, Ứng trước." },
  { id: 'cancel', en: "An order can be cancelled as long as it has not been matched. If part of it has been matched, only the rest can be cancelled.", vi: "Lệnh chưa khớp thì hủy được. Nếu lệnh đã khớp một phần thì chỉ hủy được phần còn lại." },
  { id: 'fee', en: "The trading fee is 0.15% of the order value, rounded up to whole VND.", vi: "Phí giao dịch là 0,15% giá trị lệnh, làm tròn lên tới đồng." },
  { id: 'withdraw', en: "Withdrawals go to a bank account in your own name. Requests made before 16:00 on a working day are sent the same day, later ones on the next working day.", vi: "Tiền rút được chuyển tới tài khoản ngân hàng đứng tên bạn. Yêu cầu trước 16:00 của ngày làm việc được chuyển trong ngày, trễ hơn thì sang ngày làm việc kế tiếp." },
  { id: 'password', en: "After five wrong passwords the account is locked. Choose Forgot password in the app and confirm with the code sent to your phone.", vi: "Nhập sai mật khẩu năm lần thì tài khoản bị khóa. Chọn Quên mật khẩu trong app và xác nhận bằng mã gửi tới điện thoại." },
];

export const QUESTIONS: { want: string; en: string; vi: string; meaning: Record<Lang, number[]> }[] = [
  { want: 'settle', en: "I sold my shares. When does the cash arrive?", vi: "Bán cổ phiếu xong khi nào tiền về?", meaning: { en: [0.902, 0.875, 0.805, 0.816, 0.84, 0.78], vi: [0.896, 0.834, 0.82, 0.834, 0.836, 0.808] } },
  { want: 'cancel', en: "Can I take back an order that I placed by mistake?", vi: "Đặt nhầm rồi thì rút lại được không?", meaning: { en: [0.79, 0.803, 0.857, 0.781, 0.812, 0.799], vi: [0.808, 0.797, 0.844, 0.816, 0.85, 0.815] } },
  { want: 'advance', en: "I need my money today, before it arrives. What can I do?", vi: "Tôi cần tiền gấp hôm nay thì làm sao?", meaning: { en: [0.853, 0.888, 0.827, 0.798, 0.865, 0.803], vi: [0.841, 0.858, 0.799, 0.816, 0.853, 0.795] } },
  { want: 'password', en: "I can't get into my account any more", vi: "Tôi không đăng nhập được nữa", meaning: { en: [0.782, 0.803, 0.794, 0.751, 0.815, 0.837], vi: [0.815, 0.81, 0.824, 0.808, 0.807, 0.844] } },
  { want: 'fee', en: "What does buying shares cost me?", vi: "Mua cổ phiếu thì mất bao nhiêu chi phí?", meaning: { en: [0.849, 0.793, 0.767, 0.807, 0.799, 0.761], vi: [0.841, 0.794, 0.799, 0.826, 0.789, 0.785] } },
];

// Words too common to say anything about the topic.
const COMMON: Record<Lang, Set<string>> = {
  en: new Set('a an and any by can do does i in into is it me my of on that the to what when you your'.split(' ')),
  vi: new Set('có của để được là một này nữa rồi tôi thì và bạn ở không'.split(' ')),
};
const words = (text: string, lang: Lang) => new Set(text.toLowerCase().match(/[\p{L}\d]+/gu)?.filter((w) => !COMMON[lang].has(w)));

/** How many different words of the question also occur in the passage. */
export function sharedWords(question: string, passage: string, lang: Lang): number {
  const inPassage = words(passage, lang);
  return [...words(question, lang)].filter((w) => inPassage.has(w)).length;
}

/** The ids of the best passages; passages with a score of 0 are never returned. */
export function best(scores: number[], count: number): string[] {
  return scores.map((s, i) => ({ s, id: PASSAGES[i].id })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, count).map((x) => x.id);
}
