import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['"When does the cash arrive after a sale?"', '"Bán xong khi nào tiền về?"'], answer: 0, why: ['The same text for all customers, written in the help centre.', 'Khách nào cũng cùng một câu, có sẵn trong tài liệu.'] },
  { text: ['"Was my order 7 matched?"', '"Lệnh số 7 của tôi khớp chưa?"'], answer: 1, why: ['Different for each customer and each minute.', 'Mỗi khách một khác, mỗi phút một khác.'] },
  { text: ['"I sold on Monday. Has the money arrived yet, and if not, when?"', '"Tôi bán hôm thứ Hai. Tiền về chưa, chưa thì bao giờ?"'], answer: 2, why: ['The rule is in a document, the state of this account in the database.', 'Quy định nằm trong tài liệu, tình trạng của tài khoản này nằm trong database.'] },
  { text: ['"Please write that more simply."', '"Viết lại câu đó dễ hiểu hơn giúp tôi."'], answer: 3, why: ['Everything it needs is already in the conversation.', 'Mọi thứ nó cần đã có trong cuộc trò chuyện.'] },
  { text: ['A page listing all open orders', 'Một trang liệt kê các lệnh đang chờ'], answer: 3, why: ['A database query and a table. This needs no model at all.', 'Một câu truy vấn và một cái bảng. Việc này chẳng cần model.'] },
];

export default function Ais10ChooseDemo() {
  return <AisPick rows={ROWS} choices={[['RAG', 'RAG'], ['Tool', 'Tool'], ['Both', 'Cả hai'], ['Neither', 'Không cần']]} start={['What does each of these need?', 'Mỗi việc dưới đây cần gì?']} />;
}
