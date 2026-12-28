import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['handler.go, in a company repository, with the tool the company approved', 'handler.go trong repo công ty, dùng công cụ công ty đã duyệt'], answer: 0, why: ['Approved tool, normal source code.', 'Công cụ đã được duyệt, code bình thường.'] },
  { text: ['The same file, in a private account on a website', 'Vẫn file đó, nhưng dán vào tài khoản cá nhân trên web'], answer: 2, why: ['The file is the same, the contract is not. The company has agreed nothing with that service.', 'File thì như nhau, nhưng thỏa thuận thì khác. Công ty chưa thống nhất gì với dịch vụ đó.'] },
  { text: ['A log with names, phone numbers and account numbers', 'Log có tên, số điện thoại và số tài khoản'], answer: 1, why: ['The bug rarely depends on the real person. Replace the values, keep the format.', 'Bug hiếm khi phụ thuộc vào người thật. Thay các giá trị đi, giữ nguyên định dạng.'] },
  { text: ['A .env file, to find out why the connection fails', 'File .env, để tìm lý do không kết nối được'], answer: 1, why: ['The names of the variables are enough. The values never need to leave.', 'Chỉ cần tên các biến là đủ. Giá trị thì không bao giờ cần gửi đi.'] },
  { text: ['A copy of the customer table, to test a query', 'Bản sao bảng khách hàng, để thử một câu truy vấn'], answer: 2, why: ['Generate made-up rows instead. The table structure is all the query needs.', 'Hãy tạo dữ liệu giả. Câu truy vấn chỉ cần cấu trúc bảng.'] },
];

export default function Ais07SendDemo() {
  return <AisPick rows={ROWS} choices={[['Send it', 'Gửi được'], ['Clean it first', 'Làm sạch đã'], ['Do not send', 'Không gửi']]} start={['What would you do with each of these?', 'Với mỗi thứ dưới đây, bạn sẽ làm gì?']} />;
}
