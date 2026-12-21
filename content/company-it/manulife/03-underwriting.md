# Underwriting

## Underwriting trong bảo hiểm là gì?

Underwriting (Thẩm định bảo hiểm) là quá trình công ty bảo hiểm đánh giá mức độ rủi ro của khách hàng trước khi quyết định có chấp nhận bảo hiểm hay không, và nếu chấp nhận thì áp dụng những điều kiện nào.

Trong bảo hiểm nhân thọ (Life Insurance), Underwriting thường diễn ra **sau khi khách hàng nộp Application/Proposal và trước khi hợp đồng (Policy) được phát hành.**


## Quy trình cơ bản?

**1.Agent:** Đại lý tư vấn bảo hiểm cho khách hàng.

**2.Application/Proposal:** Đại lý tạo và gửi hồ sơ yêu cầu bảo hiểm.

**3.Underwriting:** Công ty bảo hiểm thẩm định hồ sơ.

**4.Decision:** Đưa ra quyết định chấp nhận, từ chối hoặc yêu cầu bổ sung thông tin.

**5.Policy Issuance:** Phát hành hợp đồng nếu đáp ứng các điều kiện cần thiết.

## Underwriting kiểm tra những gì?

**Ví dụ** khách hàng Nguyễn Văn A, 40 tuổi, đăng ký bảo hiểm nhân thọ với số tiền bảo hiểm 2 tỷ VNĐ.

Underwriter (chuyên viên thẩm định) có thể đánh giá:

| Yếu tố | Nội dung |
|---|---|
| Age | Tuổi khách hàng |
| Medical History | Tiền sử bệnh |
| Occupation | Nghề nghiệp |
| Lifestyle | Thói quen hút thuốc, uống rượu |
| Financial Status | Khả năng tài chính |
| Sum Assured | Số tiền bảo hiểm yêu cầu |
| Existing Policies | Các hợp đồng bảo hiểm hiện có |

Tùy sản phẩm và mức độ rủi ro, khách hàng có thể được yêu cầu khám sức khỏe hoặc cung cấp thêm tài liệu.

## Kết quả Underwriting
| Kết quả | Ý nghĩa |
|---|---|
| Approved / Standard | Chấp nhận bảo hiểm theo điều kiện tiêu chuẩn |
| Rated / Loading | Chấp nhận nhưng tăng phí do rủi ro cao |
| Exclusion | Chấp nhận nhưng loại trừ một số rủi ro |
| Postponed | Tạm hoãn quyết định |
| Declined | Từ chối bảo hiểm |
| Pending Requirements | Chờ bổ sung hồ sơ hoặc khám sức khỏe |

**Ví dụ:**

Khách hàng có tiền sử cao huyết áp. Underwriter có thể yêu cầu kết quả khám sức khỏe và quyết định chấp nhận với mức phí tăng thêm.

## Underwriting trong hệ thống IT bảo hiểm

Với vai trò Back-end Developer, Vinh có thể hình dung luồng xử lý như sau:

Agent → Application Service → Underwriting Service → Policy Service

**Ví dụ:**

**Bước 1:** Agent submit Application

Agent ID: AGT001
Customer ID: CUS001
Application ID: APP001
Status: SUBMITTED

**Bước 2:** Application được chuyển sang Underwriting

Underwriting Case ID: UW001
Application ID: APP001
Status: UNDER_REVIEW

**Bước 3:** Underwriter đánh giá

Decision: APPROVED
Risk Classification: STANDARD

**Bước 4:** Phát hành Policy

Policy Number: POL001
Status: ISSUED

Các ID và status trên chỉ là ví dụ; tên trạng thái thực tế phụ thuộc hệ thống.

##  Phân biệt Underwriting và Claim

Đây là hai nghiệp vụ rất quan trọng trong ngành bảo hiểm:

| Aim | Underwriting | Claim
|---|---|---|
| Tiếng Việt | Thẩm định bảo hiểm | Giải quyết quyền lợi bảo hiểm |
| Thời điểm | Trước khi phát hành hợp đồng | Sau khi xảy ra sự kiện yêu cầu chi trả |
| Mục đích | Đánh giá rủi ro để quyết định nhận bảo hiểm | Xác định quyền lợi được chi trả |
| Input chính | Application/Proposal | Policy + Claim |
| Output | Underwriting Decision | Claim Decision |

## Các thuật ngữ liên quan cần biết

Nếu Vinh đang tìm hiểu hệ thống bảo hiểm nhân thọ như Manulife, nên nắm thêm:

**NB (New Business):** Nghiệp vụ khai thác hợp đồng mới.

**UW (Underwriting):** Thẩm định bảo hiểm.

**STP (Straight Through Processing):** Xử lý tự động không cần can thiệp thủ công.

**Auto Underwriting:** Thẩm định tự động dựa trên bộ quy tắc.

**Manual Underwriting:** Thẩm định bởi chuyên viên.

**Policy Issuance:** Phát hành hợp đồng.

**Requirement:** Yêu cầu bổ sung thông tin hoặc tài liệu.

**Loading:** Phần phí bảo hiểm tăng thêm do rủi ro.

Điểm quan trọng: Underwriting không đồng nghĩa với việc phê duyệt Application. Underwriting là cả quá trình đánh giá rủi ro, còn Approval chỉ là một trong những kết quả của quá trình đó.
