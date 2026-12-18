# Java Core & JVM

## Heap và Stack khác nhau thế nào?

**Trả lời ngắn:** Heap lưu các object và array; JVM Stack chứa các stack frame của từng lần gọi method, bao gồm local variables và operand stack.

| Tiêu chí | Stack | Heap |
|---|---|---|
| Phạm vi | Mỗi thread có JVM stack riêng | Dùng chung giữa các thread |
| Nội dung | Frame, local variables, references | Object và array |
| Vòng đời | Frame được bỏ khi method kết thúc | Object được GC thu hồi khi không còn reachable |
| Lỗi thường gặp | `StackOverflowError` | `OutOfMemoryError: Java heap space` |

**Ví dụ:** Trong `User u = new User();`, biến tham chiếu `u` có thể nằm trong local variable của frame, còn object `User` thông thường nằm trên heap. JIT có thể tối ưu allocation.

**Câu hỏi tiếp:** Tại sao recursion sâu có thể gây `StackOverflowError`?

## ArrayList và LinkedList khác nhau thế nào?

**Trả lời ngắn:** `ArrayList` dựa trên mảng động, `LinkedList` dựa trên danh sách liên kết đôi.

| Thao tác | ArrayList | LinkedList |
|---|---|---|
| `get(index)` | O(1) | O(n) |
| Thêm cuối | O(1) amortized | O(1) |
| Chèn/xóa theo index | O(n) do dịch phần tử | O(n) để tìm node |
| Bộ nhớ | Thường ít overhead hơn | Thêm reference/node overhead |

**Ví dụ:** Với danh sách 100.000 sản phẩm thường xuyên truy cập theo index, ưu tiên `ArrayList`. `LinkedList` có lợi khi đã có iterator tại vị trí cần thêm/xóa nhiều lần.

**Kết luận:** Mặc định chọn `ArrayList` nếu không có lý do cụ thể khác.

## HashMap và ConcurrentHashMap khác nhau thế nào?

`HashMap` không thread-safe. `ConcurrentHashMap` hỗ trợ truy cập đồng thời, không cho phép key/value `null`.

**Ví dụ:** Cache trạng thái request được nhiều thread cập nhật nên cân nhắc `ConcurrentHashMap`, hoặc một cache chuyên dụng có eviction.
