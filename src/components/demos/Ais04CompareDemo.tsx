import AisSwitch, { type Panel } from './AisSwitch.tsx';

// Measured on 28 December 2026: git diff --shortstat after each of six runs from the same commit.
const PANELS: Panel[] = [
  { tab: ['Vague request', 'Yêu cầu mơ hồ'], cards: [
    { title: ['Three runs', 'Ba lần chạy'], code: true, body: ['run 1: 3 files, 83 lines added\nrun 2: 3 files, 70 lines added\nrun 3: 3 files, 69 lines added', 'lần 1: 3 file, thêm 83 dòng\nlần 2: 3 file, thêm 70 dòng\nlần 3: 3 file, thêm 69 dòng'] },
    { title: ['What was built', 'Nó đã làm gì'], body: ['Cash check with fee\nMoney held by open orders\nA changed way of saving orders\nTests for all of it', 'Kiểm tra tiền, có tính phí\nGiữ tiền cho lệnh đang mở\nĐổi cách lưu lệnh\nTest cho tất cả'] },
  ], note: ['The code works. But the reservation was the AI\'s decision, and you must now review it.', 'Code chạy được. Nhưng phần giữ tiền là do AI tự quyết, và giờ bạn phải review nó.'] },
  { tab: ['Clear request', 'Yêu cầu rõ ràng'], cards: [
    { title: ['Three runs', 'Ba lần chạy'], code: true, body: ['run 1: 2 files, 54 lines added\nrun 2: 2 files, 43 lines added\nrun 3: 2 files, 51 lines added', 'lần 1: 2 file, thêm 54 dòng\nlần 2: 2 file, thêm 43 dòng\nlần 3: 2 file, thêm 51 dòng'] },
    { title: ['What was built', 'Nó đã làm gì'], body: ['Cash check with fee\nThe requested tests\nOne extra test for a huge price', 'Kiểm tra tiền, có tính phí\nCác test được yêu cầu\nThêm một test cho giá quá lớn'] },
  ], note: ['The same small change each time. The extra test was explained, and it is easy to accept or remove.', 'Lần nào cũng là một thay đổi nhỏ như nhau. Test thêm vào có giải thích, muốn giữ hay bỏ đều dễ.'] },
];

export default function Ais04CompareDemo() { return <AisSwitch panels={PANELS} />; }
