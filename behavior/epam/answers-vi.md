## EPAM — Câu trả lời nhắm JD (React/Next.js)

Giữ 2–3 phút, dùng STARL. Map theo JD.

1) Nâng chất lượng/refactor
- S/T: Module FE cũ khó test/mở rộng.
- A: Chuẩn ESLint/Prettier, tách module, thêm RTL/MSW cho luồng quan trọng, lib UI dùng chung.
- R: Code health tăng (SonarQube), giảm rủi ro regression, review nhanh hơn.
- L: Tính testability và convention duy trì tốc độ.

2) Quản lý state & side‑effects (Redux/Context)
- S/T: State phân tán, prop drilling, cập nhật không nhất quán.
- A: Dùng Redux Toolkit + RTK Query; cô lập side effects; selector + memoization.
- R: Ít bug, luồng dữ liệu dự đoán, hiệu năng tốt hơn.
- L: Ranh giới rõ + pattern RTK giảm phức tạp vô tình.

3) Unit/Integration test (RTL, MSW)
- S/T: Coverage thấp; test flaky.
- A: Unit cho hook/component nặng logic; integration với MSW mock API; fixture ổn định.
- R: Coverage 35%→75%; bug prod ~−30%.
- L: Ưu tiên theo rủi ro và hành trình người dùng.

4) E2E Playwright
- S/T: Checkout/login thiếu E2E.
- A: Thêm smoke + critical path; chạy song song trên CI; visual diff trang chính.
- R: Bắt sớm regression; phát hành an toàn hơn.
- L: Bộ E2E nhỏ, đáng tin > bộ lớn, flaky.

5) Hợp tác đa nhóm
- S/T: FE bị chặn bởi BE (shape API, cadence).
- A: Đề xuất BFF; định nghĩa hợp đồng, caching, SDK typed; RFC ngắn gọn, demo async.
- R: Lead time rút ngắn, ít vòng lặp FE‑BE; thử nghiệm nhanh hơn.
- L: Tách lớp + tài liệu tốt giúp async‑first hiệu quả.

6) Hiệu năng & observability (mức quen thuộc)
- S/T: Một số trang chậm, lỗi không quan sát được.
- A: Thêm Web Vitals, Sentry, profiling nhẹ; sửa điểm tác động cao.
- R: Quan sát tốt hơn; có cải thiện hiệu năng khi cần.
- L: Đo trước tối ưu; mặc định bật quan sát.

7) Quy trình CI/CD
- S/T: Pipeline chậm, thiếu ổn định.
- A: Cache dependencies, tách job, chạy song song, thêm quality gate.
- R: Pipeline nhanh hơn ~50%; phát hành dự đoán được.
- L: Xem CI như sản phẩm để cải tiến liên tục.

8) Giao tiếp async‑first
- S/T: Team phân tán múi giờ.
- A: Viết RFC/design note ngắn gọn, note họp, demo ghi hình; rõ owner và deadline.
- R: Ít họp, quyết định nhanh.
- L: Rõ ràng thì scale; họp là ngoại lệ.
