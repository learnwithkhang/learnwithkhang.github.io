import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['Claude edited handler.go in the wrong way', 'Claude sửa handler.go sai cách'], answer: 0, why: ['Edits made with its own file tools are saved at each of your messages.', 'Những chỗ sửa bằng tool sửa file của nó được lưu lại theo từng tin nhắn của bạn.'] },
  { text: ['A shell command deleted a file that Claude had never edited', 'Một lệnh shell xóa mất file mà Claude chưa từng sửa'], answer: 1, why: ['Such a file is not tracked. Get it back from git.', 'File như vậy không được theo dõi. Hãy lấy lại từ git.'] },
  { text: ['The conversation went off in a useless direction', 'Cuộc trò chuyện đi lạc sang hướng vô ích'], answer: 0, why: ['You can restore the conversation and keep the current code.', 'Có thể khôi phục cuộc trò chuyện mà vẫn giữ code hiện tại.'] },
  { text: ['A command deleted rows in a shared database', 'Một lệnh xóa mất dữ liệu trong database dùng chung'], answer: 1, why: ['That happened outside your files. Only a backup helps, so such commands should not run without you.', 'Việc này xảy ra bên ngoài các file. Chỉ có bản sao lưu mới cứu được, nên lệnh kiểu này không được tự chạy.'] },
  { text: ['The commit has been pushed', 'Commit đã được push lên'], answer: 1, why: ['Others may already have it. Use a new commit that reverts it.', 'Người khác có thể đã lấy về. Hãy tạo một commit mới để đảo ngược.'] },
];

export default function Ais03UndoDemo() {
  return <AisPick rows={ROWS} choices={[['Comes back', 'Lấy lại được'], ['Does not', 'Không được']]} start={['Does /rewind bring it back?', '/rewind có lấy lại được không?']} />;
}
