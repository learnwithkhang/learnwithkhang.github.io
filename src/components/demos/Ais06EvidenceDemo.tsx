import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['"All tests pass and the feature is ready."', '"Mọi test đều qua và tính năng đã sẵn sàng."'], answer: 1, why: ['A sentence. Ask for the command and its output.', 'Chỉ là một câu. Hãy đòi lệnh đã chạy và kết quả của nó.'] },
  { text: ['The output of go test -race ./..., run after the last edit', 'Kết quả của go test -race ./..., chạy sau lần sửa cuối'], answer: 0, why: ['It comes from a program and belongs to the current code.', 'Nó đến từ một chương trình và ứng với code hiện tại.'] },
  { text: ['Test output from before the last edit', 'Kết quả test có từ trước lần sửa cuối'], answer: 1, why: ['It proves something about older code.', 'Nó chỉ chứng minh cho code cũ.'] },
  { text: ['A test that fails on the old code and passes on the new code', 'Một test lỗi trên code cũ và qua trên code mới'], answer: 0, why: ['It shows that this change made the difference.', 'Nó cho thấy chính thay đổi này đã tạo ra khác biệt.'] },
  { text: ['"I checked it carefully and I am sure."', '"Tôi đã kiểm tra kỹ và chắc chắn."'], answer: 1, why: ['Confidence is easy to write, whether true or not.', 'Viết ra sự tự tin thì dễ, đúng hay sai đều viết được.'] },
];

export default function Ais06EvidenceDemo() {
  return <AisPick rows={ROWS} choices={[['Evidence', 'Bằng chứng'], ['Only a claim', 'Chỉ là lời nói']]} start={['Which of these would you rely on?', 'Bạn dựa vào được những cái nào?']} />;
}
