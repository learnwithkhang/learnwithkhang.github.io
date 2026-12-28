import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['Every session should know how to run one single test', 'Phiên nào cũng cần biết cách chạy riêng một test'], answer: 0, why: ['Short, always useful, and not a hard rule.', 'Ngắn, lúc nào cũng cần, và không phải luật cứng.'] },
  { text: ['Every edited Go file must be formatted', 'File Go nào sửa xong cũng phải được format'], answer: 2, why: ['It has to happen each time and needs no judgement.', 'Phải xảy ra mọi lần và không cần cân nhắc gì.'] },
  { text: ['How our team writes a database migration, in 12 steps', 'Cách nhóm viết migration cho database, gồm 12 bước'], answer: 1, why: ['Needed for one kind of task. The rest of the time it should not fill the window.', 'Chỉ cần cho một loại việc. Lúc khác thì không nên chiếm chỗ trong cửa sổ.'] },
  { text: ['Read the current ticket from the ticket system', 'Đọc ticket hiện tại từ hệ thống quản lý ticket'], answer: 3, why: ['Data from another system, unless a command-line tool already gives access.', 'Dữ liệu ở hệ thống khác, trừ khi đã có sẵn công cụ dòng lệnh.'] },
  { text: ['Search 200 files for all uses of an old function', 'Tìm trong 200 file mọi chỗ còn dùng một hàm cũ'], answer: 4, why: ['A lot of reading, a short result.', 'Đọc rất nhiều, kết quả thì ngắn.'] },
];

export default function Ais05ChooseDemo() {
  return <AisPick rows={ROWS} choices={[['CLAUDE.md', 'CLAUDE.md'], ['Skill', 'Skill'], ['Hook', 'Hook'], ['MCP', 'MCP'], ['Subagent', 'Subagent']]} start={['Choose a tool for each need.', 'Chọn một công cụ cho mỗi nhu cầu.']} />;
}
