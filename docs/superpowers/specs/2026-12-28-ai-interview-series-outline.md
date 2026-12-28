# Dàn bài đầy đủ: AI cho Software Engineer đi phỏng vấn (11 bài)

Khang chốt hướng ngày 2026-12-28. Thiết kế chung: `2026-12-28-ai-interview-series-design.md`.

- Câu hỏi xuyên suốt: **"Bạn đã áp dụng AI vào công việc như thế nào?"** Nhà tuyển dụng hỏi cách áp dụng nhiều hơn hỏi kiến thức.
- Trọng tâm là bài 3-7, đích đến là bài 8. Bài 1-2 là nền, viết gọn. Bài 9-11 cơ bản.
- Bài 3-7: mỗi mục đi từ tình huống thật của SE → cách làm với Claude Code → cách kiểm tra. Mục cuối là "Kể khi phỏng vấn".
- Câu hỏi phỏng vấn và quiz của bài 3-8 chủ yếu là tình huống.
- Ví dụ chung (Khang chọn domain chứng khoán): hệ thống đặt lệnh cổ phiếu viết bằng Go, công ty chứng khoán giả định.
  - Bài 1-8: thêm kiểm tra sức mua vào `POST /orders` trước khi nhận lệnh mua. Trường hợp biên: vừa đủ tiền, quên tính phí, hủy lệnh phải trả lại sức mua, hai lệnh cùng lúc dùng chung một khoản tiền.
  - Bài 9-11: trợ lý trả lời "Lệnh của tôi khớp chưa?" (tool) và "Bán xong khi nào tiền về?" (RAG). Trợ lý chỉ đọc: không đặt lệnh, không khuyên mua bán.
  - Quy định thị trường phải kiểm lại ở nguồn chính thức lúc viết. Không dùng code, quy trình hay tên của công ty thật.
- Bài nào cũng kết bằng Cần nhớ, 5 câu hỏi phỏng vấn, quiz 25 câu.
- Không đưa chuyện thật ở công ty của Khang lên blog; đoạn mẫu phải ghi rõ là ví dụ.

## Bài 1. LLM là gì, vì sao nó viết được văn bản
Mở đầu bằng câu hỏi xuyên suốt và bản đồ 11 bài.
1. LLM là gì; quan hệ với AI, machine learning, deep learning
2. Token: chữ cắt nhỏ rồi đổi thành số
3. Sinh văn bản: đoán token tiếp theo, lặp lại
4. Huấn luyện và tham số: khả năng đó từ đâu ra
5. Attention: query, key, value, nhiều head, không nhìn trước
6. Transformer: cả khối chạy ra sao, vì sao thay RNN, ảnh hưởng gì khi dùng (Khang yêu cầu viết sâu hơn, 2026-12-28)
7. Từ viết tiếp sang trả lời: dạy làm theo yêu cầu, phản hồi của người
8. Hỏi giống nhau, đáp khác nhau: xác suất, temperature
9. Vì sao nó bịa; mốc kiến thức; điều này buộc SE phải kiểm tra

Để lại: nó chỉ viết ra chữ, sao sửa được file?

## Bài 2. Từ LLM đến coding agent
1. Context window: tất cả những gì nó thấy
2. Model không tự nhớ giữa các lần gọi
3. Tool: model yêu cầu, chương trình bên ngoài thực hiện
4. Vòng lặp: đọc → làm → kiểm tra
5. Phần nào là model, phần nào là Claude Code
6. Chat, gợi ý code, agent: việc nào dùng cái nào

Để lại: dùng nó trên repo thật thế nào?

## Bài 3. Dùng Claude Code trong công việc hằng ngày
1. Cài đặt, nơi chạy, phiên đầu tiên
2. Vào repo lạ: hỏi để hiểu trước khi sửa
3. Thêm tính năng: lập kế hoạch → duyệt → sửa
4. Sửa bug: tái hiện → tìm nguyên nhân → sửa → test
5. Viết test, review diff, commit, mở PR
6. Quyền: các chế độ, khi nào từ chối
7. Nó làm sai: ngắt, sửa hướng, hoàn tác; điều gì không hoàn tác được
8. Quản lý phiên: `/clear`, `/compact`, mở lại phiên cũ
9. Kể khi phỏng vấn: một ngày làm việc có AI. Kèm bảng tra lệnh

Để lại: chạy được nhưng chưa đúng ý, yêu cầu sao cho tốt hơn?

## Bài 4. Giao việc cho AI
1. Yêu cầu tốt có gì: mục tiêu, phạm vi, ràng buộc, thế nào là xong
2. Cùng một việc, yêu cầu mơ hồ và rõ ràng ra kết quả khác nhau thế nào
3. Đưa ngữ cảnh: file, log lỗi, code mẫu trong repo
4. Khi nào cần kế hoạch, khi nào làm luôn
5. Chia việc lớn thành phần kiểm tra được
6. Giữ context gọn; sửa hai lần chưa được thì làm lại từ đầu
7. Kể khi phỏng vấn: mình giao một tính năng cho AI ra sao

Để lại: phiên nào cũng phải dặn lại những điều giống nhau.

## Bài 5. Chỉnh Claude Code theo dự án và nhóm
1. CLAUDE.md: nên ghi gì, không nên ghi gì
2. Lời dặn có thể bị bỏ qua, luật thì không
3. Hook và luật cấm
4. Skill: quy trình nhóm hay lặp lại
5. MCP: nối với hệ thống bên ngoài
6. Subagent: tách việc ra context riêng
7. Bảng chọn: nhu cầu nào dùng cái nào, tốn bao nhiêu context
8. Kể khi phỏng vấn: mình giúp cả nhóm dùng AI thống nhất ra sao

Để lại: nó làm nhanh rồi, code có đúng không?

## Bài 6. Kiểm tra code AI viết
1. Ai chịu trách nhiệm: người đưa code vào
2. Lỗi "gần đúng": API không tồn tại, thiếu trường hợp biên, sửa test cho qua
3. Tự liệt kê trường hợp biên, rồi để test làm tiêu chí
4. Đọc diff theo thứ tự nào
5. Nhờ agent khác review và giới hạn của cách này
6. Đòi bằng chứng trước khi tin là "xong"
7. Kể khi phỏng vấn: một lần AI sai và cách phát hiện

Để lại: code đúng, nhưng có làm lộ hay hỏng gì không?

## Bài 7. Rủi ro, và khi nào không dùng AI
1. Dữ liệu nào rời khỏi máy
2. Secret: API key, file `.env`
3. Prompt injection: lệnh giấu trong nội dung AI đọc
4. Bộ ba nguy hiểm: dữ liệu riêng, nội dung lạ, đường gửi ra ngoài
5. Quyền tối thiểu và sandbox
6. Bản quyền và quy định công ty
7. Khi nào không nên dùng
8. Kể khi phỏng vấn: giới hạn mình tự đặt ra

Để lại: đủ cách làm rồi, ghép thành câu trả lời thế nào?

## Bài 8. "Bạn đã áp dụng AI vào công việc như thế nào?"
1. Người hỏi muốn biết gì: dùng thật, kiểm soát được, hiểu code mình nộp
2. Khung trả lời 1-2 phút: dùng vào đâu, cách làm, kiểm tra, kết quả, giới hạn
3. Áp dụng theo từng khâu: đọc code, thiết kế, viết code, test, bug, review, tài liệu
4. Áp dụng ở mức nhóm
5. Câu trả lời yếu và mạnh đặt cạnh nhau
6. "Có nhanh hơn thật không?": nghiên cứu nói gì, tự đo thế nào
7. Câu hỏi xoáy: AI làm sai, công ty cấm, không có AI thì sao, AI có thay SE không
8. Live coding được dùng AI
9. Khung trống để điền chuyện của mình, rồi phỏng vấn thử

Để lại: "Bạn từng xây gì với LLM chưa?"

## Bài 9. Gọi Claude API
1. Một request gồm gì: model, system prompt, message
2. API không nhớ: phải gửi lại lịch sử
3. Streaming
4. Output có cấu trúc
5. Token và chi phí
6. Timeout, giới hạn tần suất, retry

Để lại: nó không biết lệnh của khách và quy định giao dịch.

## Bài 10. RAG và tool use
1. Vì sao model thiếu dữ liệu của bạn
2. RAG: tìm đoạn liên quan → đưa vào context → trả lời
3. Embedding và tìm theo nghĩa, mức cơ bản
4. RAG sai ở đâu: tìm sai hay trả lời sai
5. Tool use: model yêu cầu, code của bạn tra trạng thái lệnh
6. Chọn RAG, tool, hay không cần cả hai

Để lại: demo chạy được, khách dùng thật có ổn không?

## Bài 11. Đưa lên production
1. Eval: bộ câu hỏi có đáp án
2. Dùng model chấm model và giới hạn
3. Chi phí và độ trễ: prompt caching, chọn model
4. Bảo mật: giới hạn tool, không tin output
5. Khi AI lỗi: phương án dự phòng, log
6. Đề thiết kế hệ thống: trợ lý hỗ trợ khách của công ty chứng khoán
7. Bản đồ series: câu hỏi → bài và mục cần xem
