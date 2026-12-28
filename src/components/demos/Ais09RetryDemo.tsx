import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['529: the service is overloaded', '529: dịch vụ đang quá tải'], answer: 0, why: ['It has nothing to do with your request. Wait, then try again.', 'Không phải lỗi của request. Chờ một chút rồi thử lại.'] },
  { text: ['400: a field in the request is wrong', '400: có trường trong request bị sai'], answer: 1, why: ['The same request will be wrong again.', 'Gửi lại y như vậy thì vẫn sai.'] },
  { text: ['429: too many requests, with the header retry-after: 20', '429: quá nhiều request, có header retry-after: 20'], answer: 0, why: ['But only after 20 seconds, as the header says.', 'Nhưng phải sau 20 giây, đúng như header nói.'] },
  { text: ['401: the API key is not valid', '401: API key không hợp lệ'], answer: 1, why: ['Someone has to look at the key. Raise an alert.', 'Phải có người xem lại key. Hãy gửi cảnh báo.'] },
  { text: ['200, but the answer stopped with max_tokens', '200, nhưng câu trả lời dừng vì max_tokens'], answer: 1, why: ['The same limit cuts it off again. Raise the limit or ask for less.', 'Vẫn giới hạn đó thì lại bị cắt. Hãy tăng giới hạn hoặc yêu cầu ngắn hơn.'] },
];

export default function Ais09RetryDemo() {
  return <AisPick rows={ROWS} choices={[['Try again', 'Thử lại'], ['Do not repeat', 'Đừng gửi lại']]} start={['Does sending the same request again help?', 'Gửi lại đúng request đó có ích không?']} />;
}
