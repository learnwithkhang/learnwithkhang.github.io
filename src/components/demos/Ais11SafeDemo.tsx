import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['System prompt: "Never show the orders of other customers."', 'System prompt: "Không bao giờ cho xem lệnh của khách khác."'], answer: 1, why: ['Good as a guideline. But the model decides, and a clever text may change its mind.', 'Làm lời dặn thì tốt. Nhưng model là bên quyết, và một đoạn chữ khéo có thể làm nó đổi ý.'] },
  { text: ['The tool filters by the customer ID from the login', 'Tool lọc theo mã khách lấy từ phiên đăng nhập'], answer: 0, why: ['No wording can change this query.', 'Không câu chữ nào đổi được câu truy vấn này.'] },
  { text: ['The database account of the assistant may only read', 'Tài khoản database của trợ lý chỉ có quyền đọc'], answer: 0, why: ['Even a bug in our code cannot place an order.', 'Kể cả code của ta có bug thì cũng không đặt được lệnh.'] },
  { text: ['The answer is put into the page as HTML, because the model writes clean HTML', 'Chèn thẳng câu trả lời vào trang dưới dạng HTML, vì model viết HTML rất sạch'], answer: 1, why: ['Treat the output like user input: show it as text, or clean it first.', 'Hãy coi kết quả như dữ liệu người dùng nhập: hiện dưới dạng chữ, hoặc làm sạch trước.'] },
  { text: ['A limit of 30 questions per customer and hour', 'Giới hạn mỗi khách 30 câu hỏi một giờ'], answer: 0, why: ['It stops a script that runs up your bill overnight.', 'Nó chặn một script chạy cả đêm làm hóa đơn của bạn phình ra.'] },
];

export default function Ais11SafeDemo() {
  return <AisPick rows={ROWS} choices={[['Holds', 'Chặn được'], ['Does not hold', 'Không chắc']]} start={['Which of these protect even if the model is fooled?', 'Cái nào vẫn bảo vệ được khi model bị lừa?']} />;
}
