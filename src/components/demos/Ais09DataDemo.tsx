import AisSwitch, { type Panel } from './AisSwitch.tsx';

const PANELS: Panel[] = [
  { tab: ['Free text', 'Chữ tự do'], cards: [
    { title: ['Answer today', 'Câu trả lời hôm nay'], code: true, body: 'This looks like a question about order 7.' },
    { title: ['Answer tomorrow', 'Câu trả lời ngày mai'], code: true, tone: 'bad', body: 'Category: Order (#7)' },
  ], note: ['Good for people. Code that searches for "order" in it breaks one day.', 'Người đọc thì ổn. Còn code đi tìm chữ "order" trong đó thì sẽ có ngày hỏng.'] },
  { tab: ['With a schema', 'Có schema'], cards: [
    { title: ['Answer today', 'Câu trả lời hôm nay'], code: true, tone: 'good', body: '{"kind":"order","order_id":"7"}' },
    { title: ['Answer tomorrow', 'Câu trả lời ngày mai'], code: true, tone: 'good', body: '{"kind":"order","order_id":"7"}' },
  ], note: ['The same fields each time. Whether "order" was the right category is another question.', 'Lần nào cũng đúng các trường đó. Còn "order" có phải nhóm đúng hay không lại là chuyện khác.'] },
];

export default function Ais09DataDemo() { return <AisSwitch panels={PANELS} />; }
