## Phỏng vấn Hành vi — Câu trả lời mẫu (dịch từ bản EN, theo CV của bạn)

Dùng STARL. Thay số trong ngoặc bằng số liệu thực tế. Mỗi câu 2–3 phút.

### 1) Giới thiệu bản thân
Mình là Senior Full‑stack Developer với kinh nghiệm rộng ở frontend, backend, chiến lược testing, DevOps và bảo mật/tuân thủ, mạnh về frontend. Ở Rakkar Digital, mình nâng coverage tự động từ 35% lên 75% (giảm ~30% lỗi production), tăng tốc triển khai ~50% qua microservices và CI/CD chuẩn hoá trên AWS/GCP/K8s, và thúc đẩy kiến trúc BFF để giảm phụ thuộc, giúp team product chủ động hơn. Khi cần, mình cũng thực hiện tối ưu hiệu năng như giảm ~40% p95 API để hỗ trợ 10k+ người dùng đồng thời. Trước đó ở JobLogic, mình dẫn di trú từ View‑MVC sang Vue.js và thiết lập SonarQube quality gate. Mình coi trọng ownership end‑to‑end, giao tiếp rõ ràng và trade‑off thực tế; muốn xây các nền tảng dễ bảo trì, an toàn, có tác động đo được.

### 2) Vì sao công ty/vị trí/thời điểm này?
Trọng tâm [FinTech/SaaS/bảo mật] và các hệ thống hiệu năng cao của bạn trùng với công việc gần đây của mình: tối ưu độ trễ, củng cố CI/CD và vận hành trong bối cảnh tuân thủ. Vai trò nhấn mạnh ownership và phối hợp đa nhóm—mảng mình từng dẫn các quyết định BFF và tiêu chuẩn chất lượng. Mình có thể tạo tác động đo lường được sớm và phát triển thêm ở [lĩnh vực/quy mô/độ phủ].

### 3) Sở hữu dự án end‑to‑end
- S/T: FE bị phụ thuộc vào hình dạng/khả dụng API; tạo báo cáo phải nhờ backend, lead time dài.
- A: Dẫn dắt sáng kiến BFF: định nghĩa hợp đồng và schema GraphQL/REST, gom auth/caching, cung cấp SDK typed cho FE; xây report builder rule‑based để Product tự phục vụ.
- R: Giảm round‑trip và phụ thuộc FE‑BE; lead time cho report/feature giảm mạnh [X→Y ngày]; thử nghiệm nhanh hơn.
- L: Tách lớp qua BFF nâng năng suất và tính tự chủ của đội.

### 4) Ưu tiên khi mọi thứ đều quan trọng
- S/T: Nhiều feature cạnh tranh với deadline hiệu năng và tuân thủ.
- A: Lập ma trận impact‑effort, thống nhất KPI (p95, error rate, ngày phát hành), sắp thứ tự: hiệu năng → khoảng trống tuân thủ → feature sau cờ.
- R: Đạt mốc tuân thủ, chạm mục tiêu p95, phát hành an toàn các feature.
- L: KPI rõ ràng giúp cắt phạm vi mà vẫn đồng thuận.

### 5) Giao hàng dưới áp lực lớn
- S/T: Mốc ra mắt gắn với [SEC/khách hàng lớn].
- A: Cắt phạm vi hợp lý, feature flag, canary, lịch trực/on‑call, daily risk review 15 phút.
- R: Ra mắt đúng hạn, không sự cố nghiêm trọng; ổn định sau phát hành.
- L: Chia nhỏ và phát hành an toàn hiệu quả hơn big‑bang.

### 6) Cải thiện hiệu năng lớn nhất
- S/T: p95 cao [X ms], người dùng gặp timeout.
- A: Sửa truy vấn/index, Redis, BFF tổng hợp, worker bất đồng bộ, tinh chỉnh CDN.
- R: p95 −~40% còn [Y ms]; lỗi/timeout giảm; chịu tải 10k+ đồng thời.
- L: Dựa dữ liệu để tránh tối ưu sớm không cần thiết.

### 7) Quyết định kỹ thuật khó & trade‑offs
- S/T: Hiện đại hoá frontend từ View‑MVC cũ sang Vue.js với băng thông hạn chế.
- A: Cân nhắc rewrite vs migration dần, SSR vs CSR, quản lý state, ranh giới module. Đề xuất migration dần với interface rõ, component tái sử dụng, guardrail hiệu năng.
- R: Giảm rủi ro, cải thiện UX/hiệu năng, tăng tốc vòng lặp mà không downtime lớn.
- L: Nâng cấp dần với hợp đồng rõ ràng cho giá trị sớm và an toàn.

### 8) Xử lý mơ hồ
- S/T: “Tăng tốc dashboard”.
- A: Chuyển thành KPI (p95, TTI), vẽ hành trình người dùng, đo baseline, ưu tiên tác nhân lớn, A/B nhỏ cho caching/rendering.
- R: p95 từ [X]→[Y], giảm bounce, trải nghiệm tốt hơn.
- L: Biến mơ hồ thành mục tiêu đo được.

### 9) Nâng chất lượng/testing
- S/T: Coverage 35%, bug production tăng.
- A: Chuẩn hoá Jest/Cypress, E2E theo rủi ro cho luồng trọng yếu, CI quality gate, checklist review.
- R: 75% coverage, bug prod ~−30%, phát hành tự tin hơn.
- L: Chất lượng là quản trị rủi ro, không chỉ là con số %.

### 10) Sự cố production
- S/T: Regression sau đợt tách service sớm.
- A: Rollback nhanh qua flag; tìm nguyên nhân thiếu contract test; bổ sung canary, contract test, runbook.
- R: Khôi phục trong [MTTR]; ngăn tái diễn; giảm tần suất sự cố.
- L: Chuẩn bị đường lùi và contract test từ sớm.

### 11) Bất đồng và tạo đồng thuận
- S/T: Reporting backend‑heavy vs BFF + report builder.
- A: Thu thập dữ liệu về lead time/bảo trì, làm spike, viết RFC ngắn, họp review.
- R: Chọn BFF + builder; product tự cấu hình report; thử nghiệm nhanh hơn.
- L: Bằng chứng + prototype thuyết phục hơn ý kiến.

### 12) Ảnh hưởng bằng dữ liệu
- S/T: Tranh luận ưu tiên hiệu năng hay tính năng mới.
- A: Trình bày dashboard liên hệ p95 với conversion/chi phí support; mô phỏng ROI; đề xuất sprint hiệu năng 2 tuần.
- R: Được duyệt; cải thiện độ trễ tăng engagement và giảm ticket.
- L: Luôn nối kỹ thuật với kết quả kinh doanh.

### 13) Mentoring/nâng cấp đội ngũ
- S/T: Newbie gặp khó với testing và CI.
- A: Viết playbook, pair programming, PR mẫu, office hour.
- R: Onboard nhanh hơn, ít test flaky, review nhất quán.
- L: Chuẩn hoá tri thức thành template/checklist.

### 14) Hợp tác cross‑functional khó
- S/T: Ưu tiên xung đột giữa FE/BE/Product.
- A: Lịch review RFC hàng tuần, demo sớm, tiêu chí chấp nhận/SLO rõ.
- R: Giảm rework, giao hàng dự đoán được.
- L: Nghi thức nhẹ nhàng giúp tránh lệch kỳ vọng đắt giá.

### 15) Giao tiếp giúp dự án thành công
- S/T: Migration nhiều team gây nhiễu thông tin.
- A: Tóm tắt điều hành ở đầu, trang trạng thái 1 trang (rủi ro/chủ sở hữu), cập nhật async, demo ghi hình.
- R: Ít họp hơn, ownership rõ, mốc đúng hạn.
- L: Tóm tắt + nhịp độ ổn định hiệu quả hơn tài liệu dài.

### 16) Thất bại/regression và bài học
- S/T: Regression ở đợt microservice sớm.
- A: Postmortem không đổ lỗi; thêm canary, cảnh báo SLO, contract test; cập nhật runbook.
- R: MTTR cải thiện; các lần phát hành sau không sự cố.
- L: Biến thất bại thành quy trình và công cụ tốt hơn.

### 17) Góp ý mang tính xây dựng
- S/T: CI chậm (~[N] phút) chặn throughput.
- A: Đề xuất và làm mẫu tách job song song/caching; chia sẻ PR và số liệu.
- R: Thời gian build −[X%]; tiết kiệm nhiều giờ mỗi tuần.
- L: Góp ý đi kèm lộ trình cụ thể và số liệu.

### 18) Nhận phản hồi khó
- S/T: Mình hay nhảy thẳng vào giải pháp.
- A: Chuyển sang hỏi rõ ràng ràng buộc, tóm tắt rồi mới đề xuất; xin feedback định kỳ.
- R: Thảo luận ngắn hơn, ít vòng thiết kế lại.
- L: Hỏi đúng tốt hơn trả lời nhanh.

### 19) Bảo mật/tuân thủ
- S/T: Cần tư thế bảo mật mạnh hơn cho [SEC/tuân thủ].
- A: Thêm quét phụ thuộc, quản lý bí mật, hardening CI, audit logging, rà soát truy cập.
- R: Vượt qua kiểm định; ít lỗ hổng hơn trong scan.
- L: Nhúng bảo mật vào pipeline thay vì xử lý sau.

### 20) Quan ngại đạo đức/rủi ro
- S/T: Đề xuất tracking có rủi ro riêng tư.
- A: Nêu rủi ro, đề xuất ẩn danh hoá & chính sách lưu trữ, ghi vào RFC.
- R: Phương án an toàn riêng tư được duyệt; không ảnh hưởng khách hàng.
- L: Đạo đức/tuân thủ là ràng buộc thiết kế.

### 21) Tạo tác động đo lường được
- S/T: Việc giao tính năng và báo cáo chậm do FE phụ thuộc BE.
- A: BFF + report builder tự phục vụ (xem câu 3), ưu tiên theo ROI và nhu cầu stakeholder.
- R: Lead time cho report/feature giảm [X%]; đội product thử nghiệm nhanh hơn; vận tốc đo được tăng [metric].
- L: Đòn bẩy nền tảng (decoupling, self‑serve) tạo tác động bền vững.

### 22) Quyết định không xây gì
- S/T: Wishlist dài.
- A: Xếp hạng theo impact/effort/risk; loại mục tác động thấp; phát hành phần có ROI cao sau cờ.
- R: Kịp deadline với kết quả ý nghĩa.
- L: Chiến lược là lựa chọn bỏ bớt.

### 23) Vừa nhanh vừa an toàn khi phát hành
- A: Đóng góp vào trunk‑based, PR nhỏ, CI gate, feature flag, canary/blue‑green, rollback tự động, error budget.
- R: Tốc độ triển khai của team tăng ~50% với ít sự cố hơn.
- L: Tốc độ đến từ giảm kích thước lô và rủi ro.

### 24) Ghi lại quyết định (RFC/ADR)
- S/T: Cần đồng thuận cho kiến trúc BFF.
- A: Viết RFC 1–2 trang: goals/non‑goals, phương án/pro‑con, chi phí, rủi ro, rollout, owner, metric; lưu ADR quyết định cuối.
- R: Đồng thuận nhanh, triển khai trơn tru.
- L: Viết một lần, căn chỉnh cho nhiều bên.

### 25) Câu hỏi ngược lại
1) KPI 2–3 cái quan trọng nhất và SLO hiện tại của team là gì?
2) Quy trình phát hành an toàn (flag, canary, rollback)? Tiêu chí dừng rollout?
3) Nút thắt lớn nhất về hiệu năng hoặc tốc độ phát triển hiện nay?
4) Cách đề xuất và ghi lại quyết định kiến trúc (RFC/ADR)?
5) Cơ hội dẫn dắt không chức danh và lộ trình phát triển?
