import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['Ten similar tests for a function you know well', 'Mười test tương tự nhau cho một hàm bạn nắm rõ'], answer: 0, why: ['Boring for you, and mistakes are easy to see.', 'Bạn thấy chán, còn sai thì dễ nhận ra.'] },
  { text: ['A legal rule: may this customer sell these shares today?', 'Quy định pháp lý: hôm nay khách này có được bán số cổ phiếu này không?'], answer: 2, why: ['The answer must come from the official text and from the people responsible, not from a likely sentence.', 'Câu trả lời phải lấy từ văn bản chính thức và người phụ trách, không phải từ một câu nghe hợp lý.'] },
  { text: ['A change to how orders lock the account', 'Thay đổi cách khóa tài khoản khi đặt lệnh'], answer: 1, why: ['Useful as a partner, but you write down the design and check every path.', 'Dùng làm người bàn bạc thì tốt, nhưng bạn phải tự viết thiết kế và kiểm tra từng nhánh.'] },
  { text: ['Your first program in a language you want to learn', 'Chương trình đầu tiên bằng ngôn ngữ bạn muốn học'], answer: 1, why: ['Ask it to explain and to review. If it writes everything, you learn little.', 'Hãy nhờ nó giải thích và review. Nó viết hết thì bạn học được rất ít.'] },
  { text: ['Running a migration on the production database', 'Chạy migration trên database production'], answer: 2, why: ['It may help to write and test the script. A person runs it through the usual process.', 'Nó có thể giúp viết và thử script. Người mới là bên chạy, theo quy trình thông thường.'] },
];

export default function Ais07UseDemo() {
  return <AisPick rows={ROWS} choices={[['Let it work', 'Để nó làm'], ['Work closely', 'Làm cùng, theo sát'], ['Not by AI', 'Không giao cho AI']]} start={['How much would you hand over?', 'Bạn sẽ giao tới mức nào?']} />;
}
