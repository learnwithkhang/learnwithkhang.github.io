import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['Asked about cancelling. Passages sent: withdrawals. Answer: about withdrawals.', 'Hỏi về hủy lệnh. Đoạn được gửi: rút tiền. Trả lời: chuyện rút tiền.'], answer: 0, why: ['The model never saw the right text.', 'Model chưa từng thấy đoạn đúng.'] },
  { text: ['Passage says "before 16:00". Answer says "before 18:00".', 'Đoạn văn ghi "trước 16:00". Câu trả lời ghi "trước 18:00".'], answer: 1, why: ['The right text was there. The model did not stick to it.', 'Đoạn đúng đã có. Model không bám theo nó.'] },
  { text: ['The passage found is correct, but it describes last year\'s fee.', 'Đoạn tìm được đúng chủ đề, nhưng là mức phí năm ngoái.'], answer: 2, why: ['Search and model did their job. Someone has to maintain the documents.', 'Tìm kiếm và model đều làm đúng việc. Phải có người cập nhật tài liệu.'] },
  { text: ['Nothing suitable was found. The answer names a margin rate anyway.', 'Không tìm được gì phù hợp. Câu trả lời vẫn nêu một mức lãi margin.'], answer: 1, why: ['It should have said that the documents do not contain it.', 'Đáng ra nó phải nói là tài liệu không có.'] },
  { text: ['The sentence was cut in half, and "only the rest" landed in another passage.', 'Câu bị cắt đôi, phần "chỉ phần còn lại" rơi sang đoạn khác.'], answer: 0, why: ['The cut happened while preparing the search. Cut at paragraphs, not after a fixed number of characters.', 'Lỗi nằm ở bước chuẩn bị cho tìm kiếm. Hãy cắt theo đoạn văn, đừng cắt theo số ký tự cố định.'] },
];

export default function Ais10FailDemo() {
  return <AisPick rows={ROWS} choices={[['Search', 'Tìm kiếm'], ['Answer', 'Trả lời'], ['Documents', 'Tài liệu']]} start={['Where would you start to repair?', 'Bạn sẽ bắt đầu sửa từ đâu?']} />;
}
