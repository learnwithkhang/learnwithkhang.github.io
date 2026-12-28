import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['Run the tests with go test -race ./...', 'Chạy test bằng go test -race ./...'], answer: 0, why: ['It would find go test, but not that you want -race.', 'Nó tự tìm ra go test, nhưng không biết bạn muốn có -race.'] },
  { text: ['handler.go contains the HTTP handlers', 'handler.go chứa các HTTP handler'], answer: 1, why: ['One look at the file shows this.', 'Mở file ra là thấy ngay.'] },
  { text: ['Fee changes need approval from the finance team', 'Đổi mức phí phải được bên tài chính duyệt'], answer: 0, why: ['A decision between people. Nothing in the code says so.', 'Đây là quyết định giữa con người. Trong code không có chỗ nào nói.'] },
  { text: ['Write clean, readable and maintainable code', 'Viết code sạch, dễ đọc và dễ bảo trì'], answer: 1, why: ['It cannot be checked, and it changes nothing.', 'Không kiểm tra được, và cũng chẳng thay đổi gì.'] },
  { text: ['The full release procedure in 60 steps', 'Toàn bộ quy trình phát hành gồm 60 bước'], answer: 1, why: ['Useful, but only sometimes. Section 4 has a better place for it.', 'Có ích, nhưng chỉ thỉnh thoảng mới cần. Mục 4 có chỗ hợp hơn.'] },
];

export default function Ais05LineDemo() {
  return <AisPick rows={ROWS} choices={[['Write it down', 'Ghi vào'], ['Leave it out', 'Bỏ qua']]} start={['Does this line belong in CLAUDE.md?', 'Dòng này có nên nằm trong CLAUDE.md không?']} />;
}
